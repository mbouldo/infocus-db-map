import os
from itertools import combinations

import matplotlib.pyplot as plt
import pandas as pd
from scipy.stats.contingency import odds_ratio

PATH = "us-data/us_data.jsonl"
NYC_ONLY = False
NYC_COUNTIES = ["36005", "36047", "36061", "36081", "36085"]
GROUPS = ["Black", "Hispanic", "Asian"]
RACES = ["White", "Black", "Hispanic", "Asian"]
OUTCOMES = {
    "Met_Colon_Screen": "Met colorectal screen",
    "Met_Breast_Screen": "Met breast screen",
}
REFERENCE = "Balanced"  # or "ICE < -0.5" or "ICE >= 0.5"
COLORS = {"ICE < -0.5": "#58799b", "Balanced": "#f2f4f6", "ICE >= 0.5": "#9ab3cc"}

# Load tracts, dropping any with no population or missing race data
df = pd.read_json(PATH, lines=True, dtype={"GEOID": str})
if NYC_ONLY:
    df = df[df["GEOID"].str[:5].isin(NYC_COUNTIES)]
df = df[df["Total"] > 0].dropna(subset=RACES)

# Balanced = no pair of groups has an ICE below -0.25 or above 0.25
balanced = pd.Series(True, index=df.index)
for a, b in combinations(RACES, 2):
    pair_ice = (df[a] - df[b]).round(6)
    balanced = balanced & pair_ice.between(-0.25, 0.25)

rows = []    # for the table
points = []  # for the graph
for column, outcome in OUTCOMES.items():
    dataset_median = df[column].median()
    print(f"{outcome}: dataset median = {dataset_median:.1f}%")

    for group in GROUPS:
        # ICE = White share - group share
        ice = (df["White"] - df[group]).round(6)
        tracts = {
            "ICE < -0.5": df[ice < -0.5][column].dropna(),
            "Balanced": df[balanced][column].dropna(),
            "ICE >= 0.5": df[ice >= 0.5][column].dropna(),
        }

        # Tracts at or above the dataset median, and tracts below it
        counts = {}
        for name, values in tracts.items():
            above = int((values >= dataset_median).sum())
            counts[name] = [above, len(values) - above]

        # One table row per comparison, with the reference group first
        above, below = counts[REFERENCE]
        row = {
            "Outcome": outcome,
            "Comparison": f"White vs. {group}",
            f"{REFERENCE}, %": f"{100 * above / (above + below):.1f}%",
        }
        for name, (above, below) in counts.items():
            if name == REFERENCE:
                continue
            result = odds_ratio([counts[name], counts[REFERENCE]], kind="sample")
            ci = result.confidence_interval(0.95)
            points.append([outcome, group, name, result.statistic, ci.low, ci.high])
            row[f"{name}, %"] = f"{100 * above / (above + below):.1f}%"
            row[f"{name}, OR (95% CI)"] = f"{result.statistic:.2f} ({ci.low:.2f} to {ci.high:.2f})"
        rows.append(row)

# % = share of tracts at or above the dataset median
table = pd.DataFrame(rows)
print()
print(table.to_string(index=False))

os.makedirs("abstract", exist_ok=True)
table.to_csv("abstract/us/odds_ratios.csv", index=False)
table.to_excel("abstract/us/odds_ratios.xlsx", index=False)

# Graph: one panel per outcome, one dot per odds ratio with its 95% CI
names = [name for name in COLORS if name != REFERENCE]
fig, axes = plt.subplots(1, 2, figsize=(6.5, 3), sharex=True, sharey=True)

for ax, (column, outcome) in zip(axes, OUTCOMES.items()):
    ax.axvline(1, color="#555555", linestyle=(0, (4, 2)), linewidth=0.8)
    for point_outcome, group, name, ratio, low, high in points:
        if point_outcome == outcome:
            y = GROUPS.index(group) + [-0.15, 0.15][names.index(name)]
            ax.plot([low, high], [y, y], color="black", linewidth=0.8, zorder=2)
            ax.scatter(ratio, y, s=28, color=COLORS[name], edgecolor="black", linewidth=0.6, zorder=3)
    ax.set_title(f"{outcome} (median = {df[column].median():.1f}%)", fontsize=8)
    ax.set_xlabel("Odds ratio for screening at or above\nthe median (95% CI), log scale", fontsize=7)
    ax.set_yticks(range(len(GROUPS)), [f"White vs.\n{group}" for group in GROUPS])
    ax.tick_params(labelsize=7)
    ax.spines[["top", "right"]].set_visible(False)

# Log scale, so that 0.5 and 2 are the same distance from 1
axes[0].set_xscale("log")
left, right = axes[0].get_xlim()
ticks = [t for t in [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100] if left <= t <= right]
axes[0].set_xticks(ticks, [f"{t:g}" for t in ticks])
axes[0].minorticks_off()
axes[0].set_ylim(2.5, -0.5)  # first comparison on top

# Legend
handles = [plt.Line2D([], [], marker="o", linestyle="", markersize=5, markerfacecolor=COLORS[name],
                      markeredgecolor="black", markeredgewidth=0.6) for name in names]
handles.append(plt.Line2D([], [], color="#555555", linestyle=(0, (4, 2)), linewidth=0.8))
fig.legend(handles, [*names, f"{REFERENCE} (reference)"], loc="upper center", ncol=3,
           fontsize=8, frameon=False)

fig.tight_layout(rect=(0, 0, 1, 0.91))
fig.savefig("abstract/us/odds_ratios.png", dpi=300)