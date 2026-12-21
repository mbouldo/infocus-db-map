import json
import sys
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from scipy.stats import fisher_exact

PATH = sys.argv[1] if len(sys.argv) > 1 else "us-data/us_data.jsonl"
NYC_PREFIXES = ("36005", "36047", "36061", "36081", "36085")
GROUPS = ["Black", "Hispanic", "Asian"]

ICE_CUTOFF = 0.5        # compare tracts with ICE < 0.5  vs  ICE > 0.5
SCREEN_MEDIAN = 0.651   # 65.1% of adults met colorectal screening

# ---- load ----
rows = []
with open(PATH, "r") as file:
    for line in file:
        if not line.strip():
            continue
        row = json.loads(line)
        geoid = str(row.get("GEOID", ""))
        if not geoid.startswith(NYC_PREFIXES):
            continue
        rows.append({
            "GEOID": geoid,
            "White": row.get("White"),
            **{g: row.get(g) for g in GROUPS},
            "Met_Colon_Screen": row.get("Met_Colon_Screen"),
        })

df = pd.DataFrame(rows).dropna()

# Met_Colon_Screen is stored as a percent (e.g. 65.0), so turn it into a share (0.650)
df["Above_Median"] = (df["Met_Colon_Screen"] / 100) > SCREEN_MEDIAN

low_name, high_name = f"ICE < {ICE_CUTOFF}", f"ICE > {ICE_CUTOFF}"


def odds_ratio_for(group):
    """Odds of being above the screening median, ICE < cutoff vs ICE > cutoff."""
    d = df.copy()
    d["ICE"] = d["White"] - d[group]           # ICE (White vs group)
    d = d[d["ICE"] != ICE_CUTOFF]              # a tract exactly on the line goes in neither group
    d["Side"] = np.where(d["ICE"] < ICE_CUTOFF, low_name, high_name)

    table = pd.crosstab(d["Side"], d["Above_Median"]).reindex(
        index=[low_name, high_name], columns=[True, False], fill_value=0)
    table.columns = ["Above median", "At/below median"]

    a, b = table.loc[low_name]
    c, e = table.loc[high_name]
    if 0 in (a, b, c, e):
        a, b, c, e = a + 0.5, b + 0.5, c + 0.5, e + 0.5   # standard fix when a cell is empty

    odds_ratio = (a / b) / (c / e)
    se = np.sqrt(1 / a + 1 / b + 1 / c + 1 / e)
    ci_low = np.exp(np.log(odds_ratio) - 1.96 * se)
    ci_high = np.exp(np.log(odds_ratio) + 1.96 * se)
    _, p_value = fisher_exact(table.values)

    return table, odds_ratio, ci_low, ci_high, p_value


# ---- run for each group ----
results = {}
summary = []
for g in GROUPS:
    table, orr, lo, hi, p = odds_ratio_for(g)
    results[g] = (table, orr, lo, hi, p)
    print(f"\n===== {g} =====")
    print(table)
    print(f"Odds ratio ({low_name} vs {high_name}): {orr:.2f}  (95% CI {lo:.2f} to {hi:.2f}),  p = {p:.3g}")
    summary.append({"Group": g, "Odds ratio": round(orr, 2),
                    "CI low": round(lo, 2), "CI high": round(hi, 2), "p": p})

print("\n===== Summary =====")
print(pd.DataFrame(summary).to_string(index=False))

# ---- plot: one chart per group, side by side, same y-scale ----
fig, axes = plt.subplots(1, len(GROUPS), figsize=(16, 5.5), sharey=True)

for ax, g in zip(axes, GROUPS):
    table, orr, lo, hi, p = results[g]
    n_above = table["Above median"]
    n_total = table.sum(axis=1)
    pct = (n_above / n_total.replace(0, np.nan) * 100).fillna(0)

    bars = ax.bar([f"{low_name}\n(not mostly White)", f"{high_name}\n(mostly White)"],
                  pct.values, color=["#4a6fa5", "#c07a3a"], width=0.5)

    for bar, pc, n, t in zip(bars, pct.values, n_above.values, n_total.values):
        ax.text(bar.get_x() + bar.get_width() / 2, pc + 2,
                f"{pc:.0f}%\n({n} of {t} tracts)", ha="center", va="bottom", fontsize=9)

    ax.text(0.03, 0.98, f"Odds ratio: {orr:.2f}\n95% CI: {lo:.2f} to {hi:.2f}\np = {p:.3g}",
            transform=ax.transAxes, ha="left", va="top", fontsize=10, fontweight="bold")

    ax.set_title(f"ICE White vs {g}")

axes[0].set_ylim(0, 140)   # headroom so the labels don't overlap
axes[0].set_ylabel(f"% of tracts above the median\n(> {SCREEN_MEDIAN:.1%} met colorectal screening)")
fig.suptitle("Colorectal screening above the median, by ICE group, NYC census tracts", fontsize=13)
plt.tight_layout()
plt.savefig("ice_colon_odds_all.png", dpi=150)
plt.show()  