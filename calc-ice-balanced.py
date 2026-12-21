import json
import sys
from itertools import combinations
import pandas as pd
import matplotlib.pyplot as plt

PATH = sys.argv[1] if len(sys.argv) > 1 else "us-data/us_data.jsonl"
RACES = ["White", "Black", "AIAN", "Asian", "NHOPI", "Hispanic", "Other_Races"]
NYC_PREFIXES = ("36005", "36047", "36061", "36081", "36085")

LIMIT = 0.25   # keep tracts where every ICE below is between -0.25 and +0.25

# Every pair among these groups is checked: ICE = share A - share B
ICE_GROUPS = ["White", "Black", "Hispanic", "Asian"]
PAIRS = list(combinations(ICE_GROUPS, 2))   # 6 pairs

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
            **{r: row.get(r) for r in RACES},
            "Met_Colon_Screen": row.get("Met_Colon_Screen"),    # already a percent, e.g. 65.0
            "Met_Breast_Screen": row.get("Met_Breast_Screen"),  # already a percent, e.g. 78.0
        })

df = pd.DataFrame(rows).dropna(subset=ICE_GROUPS)
print(f"NYC tracts with data: {len(df):,}")

# ---- ICE for each pair ----
for a, b in PAIRS:
    df[f"ICE_{a}_vs_{b}"] = df[a] - df[b]
ice_cols = [f"ICE_{a}_vs_{b}" for a, b in PAIRS]

# ---- keep tracts where ALL ICEs are near 0 ----
near_zero = df[ice_cols].abs().le(LIMIT).all(axis=1)
mixed = df[near_zero]
total = len(mixed)
print(f"Tracts with every ICE between -{LIMIT} and +{LIMIT}: {total:,}")

# ---- screening in those tracts (compared with all NYC tracts) ----
SCREENS = {"Met_Colon_Screen": "Colorectal", "Met_Breast_Screen": "Breast"}
screen_table = pd.DataFrame({
    "Balanced tracts (mean %)": mixed[list(SCREENS)].mean(),
    "Balanced tracts (median %)": mixed[list(SCREENS)].median(),
    "All NYC tracts (mean %)": df[list(SCREENS)].mean(),
    "All NYC tracts (median %)": df[list(SCREENS)].median(),
}).rename(index=SCREENS).round(1)
print("\n% of adults who met screening (each tract counts once):")
print(screen_table.to_string())

screen_text = "\n".join(
    f"{name}: {screen_table.loc[name, 'Balanced tracts (mean %)']:.1f}% met "
    f"(all NYC {screen_table.loc[name, 'All NYC tracts (mean %)']:.1f}%)"
    for name in SCREENS.values()
)

# ---- plot: racial composition of those tracts ----
fig, ax = plt.subplots(figsize=(9, 6))
colors = plt.cm.tab10(range(len(RACES)))

if total == 0:
    ax.text(0.5, 0.5, "No tracts meet the condition", transform=ax.transAxes,
            ha="center", va="center", fontsize=12)
else:
    data = [mixed[r].dropna().values for r in RACES]
    bp = ax.boxplot(
        data, whis=(5, 95), showfliers=False, patch_artist=True, widths=0.4,
        medianprops=dict(color="black", linewidth=1.5)
    )

    # median label next to each box, as a percent
    for i, med_line in enumerate(bp["medians"], start=1):
        med = med_line.get_ydata()[0]
        ax.text(i + 0.23, med, f"{med * 100:.0f}",
                fontsize=8, va="center", ha="left", color="black")

    for patch, c in zip(bp["boxes"], colors):
        patch.set_facecolor(c)
        patch.set_alpha(0.7)

ax.set_xticks(range(1, len(RACES) + 1))
ax.set_xticklabels(RACES, rotation=45, ha="right")
ax.set_ylim(0, 1)
ax.set_ylabel("Proportion of tract population")
ax.grid(axis="y", alpha=0.3)

# total in the top-left corner
ax.text(0.02, 0.98, f"Total tracts: {total:,}", transform=ax.transAxes,
        ha="left", va="top", fontsize=11, fontweight="bold")
ax.text(0.02, 0.92, "Average screening in these tracts:\n" + screen_text,
        transform=ax.transAxes, ha="left", va="top", fontsize=10)

ax.set_title(
    f"Racial composition of balanced NYC tracts\n"
    f"White, Black, Hispanic and Asian ICEs all between -{LIMIT} and +{LIMIT}\n"
    "box = Q1–Q3, line = median, whiskers = 5th–95th percentile",
    fontsize=11
)

plt.tight_layout()
plt.savefig("ice_balanced_tracts.png", dpi=200, bbox_inches="tight")
plt.show()