import os
from itertools import combinations

import matplotlib.pyplot as plt
import pandas as pd

PATH = "us-data/us_data.jsonl"
NYC_ONLY = True
NYC_COUNTIES = ["36005", "36047", "36061", "36081", "36085"]
GROUPS = ["Black", "Hispanic", "Asian"]
RACES = ["White", "Black", "Hispanic", "Asian"]
BARS = {"ICE < -0.5": "#58799b", "Balanced": "#f2f4f6", "ICE >= 0.5": "#9ab3cc"}

# Column in the data, label in the table, how it is stored
# percent = 0 to 100, share = 0 to 1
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
PERCENT_STATS = [stat for stat in KEY_STATS if stat[2] != "dollars"]
DOLLAR_STATS = [stat for stat in KEY_STATS if stat[2] == "dollars"]


def format_value(value, kind):
    if kind == "dollars":
        return f"${value:,.0f}"
    return f"{value:.1f}%"


def draw_bars(ax, stats, columns):
    """For each statistic, draw one thin bar per ICE group and a dashed dataset median."""
    for i, (column, label, kind) in enumerate(stats):
        medians = [columns[name][column].median() for name in BARS]
        dataset_median = columns["Dataset median"][column].median()
        positions = [i - 0.2, i, i + 0.2]

        ax.bar(positions, medians, width=0.17, color=list(BARS.values()),
               edgecolor="black", linewidth=0.5)
        ax.hlines(dataset_median, i - 0.35, i + 0.35, color="black", linestyle="--", linewidth=0.7)

        # Values sit just above the tallest bar or the dashed line
        top = max(medians + [dataset_median])
        for x, value in zip(positions, medians):
            ax.annotate(format_value(value, kind), (x, top), xytext=(0, 4),
                        textcoords="offset points", fontsize=7, rotation=90,
                        ha="center", va="bottom")

    ax.set_xticks(range(len(stats)), [label.replace(" ", "\n") for _, label, _ in stats])
    ax.set_xlim(-0.5, len(stats) - 0.5)
    ax.tick_params(labelsize=8)
    ax.tick_params(axis="x", length=0)
    ax.spines[["top", "right"]].set_visible(False)


# Load tracts, dropping any with no population or missing race data
df = pd.read_json(PATH, lines=True, dtype={"GEOID": str})
if NYC_ONLY:
    df = df[df["GEOID"].str[:5].isin(NYC_COUNTIES)]
df = df[df["Total"] > 0].dropna(subset=RACES)

# Put every share on the same 0 to 100 scale
for column, label, kind in KEY_STATS:
    if kind == "share":
        df[column] = 100 * df[column]

# Balanced = no pair of groups has an ICE below -0.25 or above 0.25
balanced = pd.Series(True, index=df.index)
for a, b in combinations(RACES, 2):
    pair_ice = (df[a] - df[b]).round(6)
    balanced = balanced & pair_ice.between(-0.25, 0.25)

# One row per group: percents on the left, income on the right with its own axis
fig, axes = plt.subplots(3, 2, figsize=(11, 8), sharex="col", sharey="col",
                         width_ratios=[len(PERCENT_STATS), 1.2])

for number, group in enumerate(GROUPS):
    # ICE = White share - group share
    ice = (df["White"] - df[group]).round(6)
    columns = {
        "ICE < -0.5": df[ice < -0.5],
        "Balanced": df[balanced],
        "ICE >= 0.5": df[ice >= 0.5],
        "Dataset median": df,
    }

    # Table: each cell is the median across the tracts in that column
    table = pd.DataFrame()
    for title, tracts in columns.items():
        table.loc["Tracts, n", title] = f"{len(tracts):,}"
        for column, label, kind in KEY_STATS:
            table.loc[label, title] = format_value(tracts[column].median(), kind)
    print(f"Table {number + 1}. Tract characteristics, White vs. {group}")
    print(table.to_string())
    print()

    # Figure
    percent_ax, dollar_ax = axes[number]
    draw_bars(percent_ax, PERCENT_STATS, columns)
    draw_bars(dollar_ax, DOLLAR_STATS, columns)
    percent_ax.set_title(f"White vs. {group}", fontsize=10, loc="left")
    percent_ax.set_ylabel("Median across tracts (%)", fontsize=8)
    dollar_ax.set_ylabel("Median across tracts ($)", fontsize=8)

axes[0, 0].set_ylim(0, 100)
axes[0, 1].set_ylim(0, 1.3 * axes[0, 1].get_ylim()[1])  # room for the values
axes[0, 1].yaxis.set_major_formatter("{x:,.0f}")

handles = [plt.Rectangle((0, 0), 1, 1, facecolor=color, edgecolor="black", linewidth=0.5)
           for color in BARS.values()]
handles.append(plt.Line2D([], [], color="black", linestyle="--", linewidth=0.7))
fig.legend(handles, [*BARS, "Dataset median"], loc="upper center", ncol=4, fontsize=8, frameon=False)

fig.tight_layout(rect=(0, 0, 1, 0.97))
os.makedirs("abstract", exist_ok=True)
fig.savefig("abstract/differences_bar.png", dpi=300)