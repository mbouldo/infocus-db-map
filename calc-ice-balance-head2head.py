import json
import sys
from itertools import combinations
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from matplotlib.patches import Patch
from scipy.stats import fisher_exact, mannwhitneyu

PATH = sys.argv[1] if len(sys.argv) > 1 else "us-data/us_data.jsonl"
NYC_PREFIXES = ("36005", "36047", "36061", "36081", "36085")
RACES = ["White", "Black", "AIAN", "Asian", "NHOPI", "Hispanic", "Other_Races"]

# ---- settings ----
BALANCED_LIMIT = 0.25                              # balanced: every pairwise ICE within +/- 0.25
BALANCED_GROUPS = ["White", "Black", "Hispanic", "Asian"]
COMPARE_GROUPS = ["Black", "Hispanic", "Asian"]    # one graph each
ICE_CUTOFF = -0.5                                   # comparison group: ICE (White vs group) < 0.5
COLON_MEDIAN = 65.1                                # your median, in percent (0.651)
BREAST_MEDIAN = None                               # None = use the NYC median from the data
ALPHA = 0.05                                       # p below this is flagged red
RED, ORANGE = "#c0392b", "#fbc58a"

# Key statistics for the table on each graph: (column, label, how to show it)
#   "share"   = stored as 0-1, shown as %
#   "percent" = already stored as a percent
#   "dollars" = money
KEY_STATS = [
    ("Met_Colon_Screen",         "Met colorectal screen", "percent"),
    ("Met_Breast_Screen",        "Met breast screen",     "percent"),
    ("Recent_Checkup",           "Recent checkup",        "percent"),
    ("College",                  "College degree",        "share"),
    ("Household Income",         "Household income",      "dollars"),
    ("Below Poverty",            "Below poverty",         "share"),
    ("Uninsured",                "Uninsured",             "share"),
    ("Medicaid Enrollment",      "Medicaid enrollment",   "share"),
    ("Annual Unemployment Rate", "Unemployment",          "share"),
    ("Lack_English_Prof",        "Lack English prof.",    "share"),
    ("Over 64",                  "Age 65+",               "share"),
]
KEY_COLS = [k[0] for k in KEY_STATS]

# ---- load ----
rows = []
with open(PATH, "r") as file:
    for line in file:
        if not line.strip():
            continue
        row = json.loads(line)
        geoid = str(row.get("GEOID", ""))
        # if not geoid.startswith(NYC_PREFIXES):
        #     continue
        rows.append({"GEOID": geoid,
                     **{r: row.get(r) for r in RACES},
                     **{c: row.get(c) for c in KEY_COLS}})

df = pd.DataFrame(rows).dropna(subset=BALANCED_GROUPS)
print(f"NYC tracts with race data: {len(df):,}")

# =====================================================================
# STEP 1: grouping - decide which group each GEOID belongs to
# =====================================================================

# Balanced: every pair of the four groups has ICE between -0.25 and +0.25
pair_ice = pd.DataFrame({f"{a}_vs_{b}": df[a] - df[b]
                         for a, b in combinations(BALANCED_GROUPS, 2)})
df["Balanced"] = pair_ice.abs().le(BALANCED_LIMIT).all(axis=1)

# Comparison groups: ICE (White vs group) < 0.5, balanced tracts removed
# so the two sides of each comparison never share a tract
for g in COMPARE_GROUPS:
    df[f"ICE_{g}"] = df["White"] - df[g]
    df[f"ICE<{ICE_CUTOFF} {g}"] = (df[f"ICE_{g}"] < ICE_CUTOFF) & ~df["Balanced"]

group_cols = ["Balanced"] + [f"ICE<{ICE_CUTOFF} {g}" for g in COMPARE_GROUPS]
df[["GEOID"] + group_cols].to_csv("tract_groups.csv", index=False)
print("\nTracts in each group (saved to tract_groups.csv):")
print(df[group_cols].sum().to_string())

# =====================================================================
# STEP 2: head-to-head comparisons
# =====================================================================
if BREAST_MEDIAN is None:
    BREAST_MEDIAN = df["Met_Breast_Screen"].median()
SCREENS = [("Met_Colon_Screen", "Colorectal", COLON_MEDIAN),
           ("Met_Breast_Screen", "Breast", BREAST_MEDIAN)]
print(f"\nMedians used: colorectal {COLON_MEDIAN:.1f}%, breast {BREAST_MEDIAN:.1f}%")


def odds_ratio(above_a, n_a, above_b, n_b):
    """Odds of being above the median, group A vs group B, with 95% CI and p-value."""
    a, b, c, d = above_a, n_a - above_a, above_b, n_b - above_b
    _, p = fisher_exact([[a, b], [c, d]]) if min(n_a, n_b) > 0 else (None, np.nan)
    if 0 in (a, b, c, d):
        a, b, c, d = a + 0.5, b + 0.5, c + 0.5, d + 0.5   # standard fix when a cell is empty
    orr = (a / b) / (c / d)
    se = np.sqrt(1 / a + 1 / b + 1 / c + 1 / d)
    return orr, np.exp(np.log(orr) - 1.96 * se), np.exp(np.log(orr) + 1.96 * se), p


def fmt(value, kind):
    if pd.isna(value):
        return "–"
    if kind == "share":
        return f"{value * 100:.1f}%"
    if kind == "percent":
        return f"{value:.1f}%"
    return f"${value:,.0f}"


def fmt_diff(value, kind):
    """Difference balanced - other. Percent-type stats are shown in percentage points (pp)."""
    if pd.isna(value):
        return "–"
    if kind == "share":
        return f"{value * 100:+.1f} pp"
    if kind == "percent":
        return f"{value:+.1f} pp"
    return f"{'+' if value >= 0 else '-'}${abs(value):,.0f}"


def compare(x, y):
    """p-value for whether two groups of tracts differ (Mann-Whitney U test)."""
    x, y = x.dropna(), y.dropna()
    if len(x) < 2 or len(y) < 2 or (x.nunique() == 1 and y.nunique() == 1 and x.iloc[0] == y.iloc[0]):
        return np.nan
    return mannwhitneyu(x, y, alternative="two-sided").pvalue


def fmt_p(p):
    if pd.isna(p):
        return "–"
    return "<0.001" if p < 0.001 else f"{p:.3f}"


balanced = df[df["Balanced"]]

for g in COMPARE_GROUPS:
    other_name = f"ICE<{ICE_CUTOFF} {g}"
    other = df[df[other_name]]
    print(f"\n===== Balanced (n={len(balanced)}) vs {other_name} (n={len(other)}) =====")

    fig, (ax_bar, ax_tab) = plt.subplots(
        1, 2, figsize=(18, 7), gridspec_kw={"width_ratios": [1, 1.2]})

    # ---- left: % of tracts above the median, grouped bars ----
    x = np.arange(len(SCREENS))
    width = 0.35
    or_lines = []
    for i, (col, name, med) in enumerate(SCREENS):
        above_bal = int((balanced[col] > med).sum())
        above_oth = int((other[col] > med).sum())
        n_bal, n_oth = int(balanced[col].notna().sum()), int(other[col].notna().sum())
        pct_bal = above_bal / n_bal * 100 if n_bal else 0
        pct_oth = above_oth / n_oth * 100 if n_oth else 0

        for offset, pct, n_above, n, color in [(-width / 2, pct_bal, above_bal, n_bal, "#6a9f58"),
                                               (+width / 2, pct_oth, above_oth, n_oth, "#4a6fa5")]:
            ax_bar.bar(x[i] + offset, pct, width, color=color)
            ax_bar.text(x[i] + offset, pct + 2, f"{pct:.0f}%\n({n_above} of {n})",
                        ha="center", va="bottom", fontsize=9)

        orr, lo, hi, p = odds_ratio(above_bal, n_bal, above_oth, n_oth)
        or_lines.append((f"{name}: OR {orr:.2f} (95% CI {lo:.2f}–{hi:.2f}), p = {fmt_p(p)}",
                         p < ALPHA))
        print(f"{name} above {med:.1f}%: balanced {above_bal}/{n_bal}, "
              f"{other_name} {above_oth}/{n_oth}  ->  {or_lines[-1][0]}")

    ax_bar.legend(handles=[Patch(color="#6a9f58", label=f"Balanced (n={len(balanced)})"),
                           Patch(color="#4a6fa5", label=f"{other_name} (n={len(other)})")],
                  loc="upper right", fontsize=9)

    ax_bar.text(0.02, 0.98, "Odds ratio = balanced vs " + other_name,
                transform=ax_bar.transAxes, ha="left", va="top", fontsize=9.5, fontweight="bold")
    for j, (line, significant) in enumerate(or_lines):
        ax_bar.text(0.02, 0.93 - j * 0.05, line, transform=ax_bar.transAxes, ha="left", va="top",
                    fontsize=9.5, fontweight="bold", color=RED if significant else "black")

    ax_bar.set_xticks(x)
    ax_bar.set_xticklabels([f"{name} screening\n(above {med:.1f}%)" for _, name, med in SCREENS])
    ax_bar.set_ylim(0, 128)   # headroom for the labels
    ax_bar.set_yticks(range(0, 101, 20))
    ax_bar.set_ylabel("% of tracts above the median")
    ax_bar.set_title("Share of tracts above the screening median")

    # ---- right: key statistics table (median tract in each group) ----
    cell_text = [["Tracts", f"{len(balanced):,}", f"{len(other):,}", "", ""]]
    significant_rows = []
    lower_cells = []   # (row, column) of the lower value in each significant row
    print(f"\n{'Statistic':<24}{'Balanced':>12}{other_name:>20}{'Difference':>14}{'p':>9}")
    for col, label, kind in KEY_STATS:
        med_bal, med_oth = balanced[col].median(), other[col].median()
        p = compare(balanced[col], other[col])
        row = [label, fmt(med_bal, kind), fmt(med_oth, kind), fmt_diff(med_bal - med_oth, kind), fmt_p(p)]
        if not pd.isna(p) and p < ALPHA:
            r_idx = len(cell_text) + 1                    # +1 for the header row
            significant_rows.append(r_idx)
            if med_bal != med_oth:
                lower_cells.append((r_idx, 1 if med_bal < med_oth else 2))
            row[0] = "* " + label
        cell_text.append(row)
        print(f"{row[0]:<24}{row[1]:>12}{row[2]:>20}{row[3]:>14}{row[4]:>9}")

    ax_tab.axis("off")
    table = ax_tab.table(cellText=cell_text,
                         colLabels=["Median tract", "Balanced", other_name, "Difference", "p"],
                         colWidths=[0.30, 0.17, 0.21, 0.18, 0.14], cellLoc="center", loc="center")
    table.auto_set_font_size(False)
    table.set_fontsize(10)
    table.scale(1, 1.6)
    for (r, c), cell in table.get_celld().items():
        if r == 0:
            cell.set_text_props(fontweight="bold")
            cell.set_facecolor(["#eeeeee", "#d9ead3", "#d6e0f0", "#eeeeee", "#eeeeee"][c])
        elif c == 0:
            cell.set_text_props(ha="left")
        if r in significant_rows:
            cell.set_text_props(color=RED, fontweight="bold")
        if (r, c) in lower_cells:
            cell.set_facecolor(ORANGE)
    ax_tab.set_title("Key statistics (median across tracts)\n"
                     f"Difference = balanced − {other_name};  pp = percentage points;  "
                     f"p from Mann-Whitney U;  red * = p < {ALPHA};  orange = the lower group", fontsize=10)

    fig.suptitle(f"Balanced tracts vs {other_name} tracts, NYC", fontsize=14)
    plt.tight_layout()
    out = f"balanced_vs_ice_{g.lower()}.png"
    plt.savefig(out, dpi=150, bbox_inches="tight")
    print(f"saved {out}")
    plt.show()