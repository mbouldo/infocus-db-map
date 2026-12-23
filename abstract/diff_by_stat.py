import os
from itertools import combinations

import matplotlib.pyplot as plt
import pandas as pd
from scipy.stats import mannwhitneyu

PATH = "us-data/us_data.jsonl"
NYC_ONLY = False
NYC_COUNTIES = ["36005", "36047", "36061", "36081", "36085"]
GROUPS = ["Black", "Hispanic", "Asian"]
RACES = ["White", "Black", "Hispanic", "Asian"]

# Bars, in the order they are drawn, and their colors
BARS = {
    "ICE < -0.5": "#58799b",
    "Balanced": "#f2f4f6",
    "ICE >= 0.5": "#e2933a",
}

# Dataset median line: 4 points on, 2 points off
MEDIAN_LINE = {"color": "#555555", "linestyle": (0, (4, 2)), "linewidth": 0.8}

# Column in the data, graph title, how it is stored
# percent = 0 to 100, share = 0 to 1
KEY_STATS = [
    ("Met_Colon_Screen",         "Met colorectal screen", "percent"),
    ("Met_Breast_Screen",        "Met breast screen",     "percent"),
]


def stars(p):
    if p < 0.001:
        return "***"
    if p < 0.01:
        return "**"
    if p < 0.05:
        return "*"
    return ""


def draw_bracket(ax, x1, x2, y, tick, text):
    ax.plot([x1, x1, x2, x2], [y - tick, y, y, y - tick], color="black", linewidth=0.7)
    ax.annotate(text, ((x1 + x2) / 2, y), xytext=(0, -0.5), textcoords="offset points",
                fontsize=7, ha="center", va="baseline")  # stars sit just above the line


# Load tracts, dropping any with no population or missing race data
df = pd.read_json(PATH, lines=True, dtype={"GEOID": str})
# if NYC_ONLY:
#     df = df[df["GEOID"].str[:5].isin(NYC_COUNTIES)]
df = df[df["Total"] > 0].dropna(subset=RACES)

# Turn shares into percents
for column, title, kind in KEY_STATS:
    if kind == "share":
        df[column] = 100 * df[column]

# Balanced = no pair of groups has an ICE below -0.25 or above 0.25
balanced = pd.Series(True, index=df.index)
for a, b in combinations(RACES, 2):
    pair_ice = (df[a] - df[b]).round(6)
    balanced = balanced & pair_ice.between(-0.25, 0.25)

# One graph per statistic, one set of bars per racial comparison
fig, axes = plt.subplots(1, 2, figsize=(6.5, 3))
axes = axes.flatten()

print("Mann-Whitney U tests, two-sided")
for ax, (column, title, kind) in zip(axes, KEY_STATS):
    dataset_median = df[column].median()
    brackets = []

    for i, group in enumerate(GROUPS):
        # ICE = White share - group share
        ice = (df["White"] - df[group]).round(6)
        low = df[ice < -0.5][column].dropna()
        middle = df[balanced][column].dropna()
        high = df[ice >= 0.5][column].dropna()

        medians = [low.median(), middle.median(), high.median()]
        ax.bar([i - 0.22, i, i + 0.22], medians, width=0.15, color=list(BARS.values()),
               edgecolor="black", linewidth=0.5)

        # Compare ICE < -0.5 with each of the other two groups
        p_middle = mannwhitneyu(low, middle).pvalue
        p_high = mannwhitneyu(low, high).pvalue
        print(f"{title}, White vs. {group} (n = {len(low)}, {len(middle)}, {len(high)}): "
              f"vs. Balanced p = {p_middle:.2g}, vs. ICE >= 0.5 p = {p_high:.2g}")

        top = max(medians + [dataset_median])
        brackets.append((i - 0.22, i, top, 1, stars(p_middle)))
        brackets.append((i - 0.22, i + 0.22, top, 2, stars(p_high)))

    # Draw a bracket for each significant difference, leaving room above the bars
    tallest = max(top for x1, x2, top, level, text in brackets)
    for x1, x2, top, level, text in brackets:
        if text:
            draw_bracket(ax, x1, x2, top + (0.12 * level - 0.05) * tallest, 0.02 * tallest, text)
    ax.set_ylim(0, 1.3 * tallest)

    ax.axhline(dataset_median, **MEDIAN_LINE)
    ax.set_title(title, fontsize=8)
    ax.set_ylabel("Median ($)" if kind == "dollars" else "Median (%)", fontsize=7)
    ax.locator_params(axis="y", nbins=7, steps=[1, 2, 5, 10], integer=True)  # whole-number ticks
    ax.yaxis.set_major_formatter("{x:,.0f}")
    ax.set_xticks(range(len(GROUPS)), [f"White vs.\n{group}" for group in GROUPS])
    ax.tick_params(labelsize=7)
    ax.spines[["top", "right"]].set_visible(False)

# Hide any graphs left empty
for ax in axes[len(KEY_STATS):]:
    ax.axis("off")

# Legend
handles = [plt.Rectangle((0, 0), 1, 1, facecolor=color, edgecolor="black", linewidth=0.5)
           for color in BARS.values()]
handles.append(plt.Line2D([], [], **MEDIAN_LINE))
fig.legend(handles, [*BARS, "Dataset median"], loc="upper center", ncol=4, fontsize=8, frameon=False)

fig.tight_layout(rect=(0, 0, 1, 0.93))
os.makedirs("abstract", exist_ok=True)
fig.savefig("abstract/us/differences_by_stat_2.png", dpi=300)