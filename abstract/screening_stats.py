import os
from itertools import combinations

import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from scipy.stats import bootstrap, mannwhitneyu
from scipy.stats.contingency import odds_ratio

PATH = "us-data/us_data.jsonl"
NYC_ONLY = True
NYC_COUNTIES = ["36005", "36047", "36061", "36081", "36085"]
GROUPS = ["Black", "Hispanic", "Asian"]
RACES = ["White", "Black", "Hispanic", "Asian"]
OUTCOMES = {
    "Met_Colon_Screen": "Met colorectal screen",
    "Met_Breast_Screen": "Met breast screen",
}
COLORS = {"ICE < -0.5": "#58799b", "ICE >= 0.5": "#9ab3cc"}  # each compared with Balanced
GRAY_DASH = {"color": "#555555", "linestyle": (0, (4, 2)), "linewidth": 0.8}


def median_difference(a, b, axis=-1):
    return np.median(a, axis=axis) - np.median(b, axis=axis)


def bootstrap_ci(samples, statistic):
    """95% CI from 5,000 resamples. The fixed seed gives the same answer every run."""
    result = bootstrap(samples, statistic, n_resamples=5000, method="percentile",
                       vectorized=True, rng=np.random.default_rng(1))
    return result.confidence_interval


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
    reference = df[balanced][column].dropna()
    reference_above = int((reference > dataset_median).sum())

    ci = bootstrap_ci((reference,), np.median)
    rows.append([outcome, "Balanced (reference)", len(reference),
                 f"{reference.median():.1f} ({ci.low:.1f} to {ci.high:.1f})", "0", "1.00", ""])

    for group in GROUPS:
        # ICE = White share - group share
        ice = (df["White"] - df[group]).round(6)
        for name, in_group in {"ICE < -0.5": ice < -0.5, "ICE >= 0.5": ice >= 0.5}.items():
            tracts = df[in_group][column].dropna()
            median_ci = bootstrap_ci((tracts,), np.median)

            # Difference in medians, in percentage points
            difference = tracts.median() - reference.median()
            diff_ci = bootstrap_ci((tracts, reference), median_difference)

            # Odds of being above the dataset median
            above = int((tracts > dataset_median).sum())
            result = odds_ratio([[above, len(tracts) - above],
                                 [reference_above, len(reference) - reference_above]], kind="sample")
            or_ci = result.confidence_interval(0.95)

            p = mannwhitneyu(tracts, reference).pvalue
            rows.append([
                outcome, f"White vs. {group}, {name}", len(tracts),
                f"{tracts.median():.1f} ({median_ci.low:.1f} to {median_ci.high:.1f})",
                f"{difference:+.1f} ({diff_ci.low:+.1f} to {diff_ci.high:+.1f})",
                f"{result.statistic:.2f} ({or_ci.low:.2f} to {or_ci.high:.2f})",
                "<0.001" if p < 0.001 else f"{p:.3f}",
            ])
            points.append([outcome, group, name, "difference", difference, diff_ci.low, diff_ci.high])
            points.append([outcome, group, name, "odds ratio", result.statistic, or_ci.low, or_ci.high])

table = pd.DataFrame(rows, columns=[
    "Outcome", "Tract group", "Tracts, n", "Median % (95% CI)",
    "Difference, points (95% CI)", "Odds ratio (95% CI)", "p",
])
print(table.to_string(index=False))
os.makedirs("abstract", exist_ok=True)
table.to_csv("abstract/screening_stats.csv", index=False)

# Graph: one row per outcome, difference on the left and odds ratio on the right
fig, axes = plt.subplots(2, 2, figsize=(6.5, 5), sharex="col", sharey=True)

for row, outcome in enumerate(OUTCOMES.values()):
    for ax, measure in zip(axes[row], ["difference", "odds ratio"]):
        ax.axvline(0 if measure == "difference" else 1, **GRAY_DASH)
        for point_outcome, group, name, point_measure, value, low, high in points:
            if point_outcome == outcome and point_measure == measure:
                y = GROUPS.index(group) + (-0.15 if name == "ICE < -0.5" else 0.15)
                ax.plot([low, high], [y, y], color="black", linewidth=0.8, zorder=2)
                ax.scatter(value, y, s=28, color=COLORS[name], edgecolor="black", linewidth=0.6, zorder=3)
        ax.set_title(outcome, fontsize=8)
        ax.set_yticks(range(len(GROUPS)), [f"White vs.\n{group}" for group in GROUPS])
        ax.tick_params(labelsize=7, labelbottom=True)
        ax.spines[["top", "right"]].set_visible(False)

axes[0, 0].set_ylim(2.5, -0.5)  # first comparison on top
axes[1, 0].set_xlabel("Difference in median, percentage points (95% CI)", fontsize=7)
axes[1, 1].set_xlabel("Odds ratio (95% CI), log scale", fontsize=7)

# Log scale for odds ratios, so that 0.5 and 2 are the same distance from 1
axes[0, 1].set_xscale("log")
left, right = axes[0, 1].get_xlim()
ticks = [t for t in [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100] if left <= t <= right]
for ax in axes[:, 1]:
    ax.set_xticks(ticks, [f"{t:g}" for t in ticks])
    ax.minorticks_off()

# Legend
handles = [plt.Line2D([], [], marker="o", linestyle="", markersize=5, markerfacecolor=color,
                      markeredgecolor="black", markeredgewidth=0.6) for color in COLORS.values()]
handles.append(plt.Line2D([], [], **GRAY_DASH))
fig.legend(handles, [*COLORS, "Balanced (reference)"], loc="upper center", ncol=3,
           fontsize=8, frameon=False)

fig.tight_layout(rect=(0, 0, 1, 0.94))
fig.savefig("abstract/screening_stats.png", dpi=300)