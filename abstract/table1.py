import os
from itertools import combinations

import matplotlib.pyplot as plt
import pandas as pd
from scipy.stats import mannwhitneyu

PATH = "us-data/us_data.jsonl"
NYC_ONLY = True
NYC_COUNTIES = ["36005", "36047", "36061", "36081", "36085"]
GROUPS = ["Black", "Hispanic", "Asian"]
RACES = ["White", "Black", "Hispanic", "Asian"]
INCOME_AXIS_MAX = 200_000  # same in every row

# Bars, in the order they are drawn, and their colors
BARS = {
    "ICE < -0.5": "#58799b",
    "Balanced": "#f2f4f6",
    "ICE >= 0.5": "#9ab3cc",
}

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

# Statistics shown in the figure (the tables show all of KEY_STATS)
# Keep income last so it sits next to its own axis on the right
FIGURE_STATS = ["Met_Colon_Screen", "Met_Breast_Screen", "College", "Household Income"]


def format_value(value, kind):
    if kind == "dollars":
        return f"${value:,.0f}"
    return f"{value:.1f}%"


def p_value(a, b):
    p = mannwhitneyu(a.dropna(), b.dropna()).pvalue
    return "†" if p < 0.05 else f"{p:.3f}"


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

figure_stats = [stat for stat in KEY_STATS if stat[0] in FIGURE_STATS]
labels = [label.replace(" ", "\n") for column, label, kind in figure_stats]

fig, axes = plt.subplots(3, 1, figsize=(6.5, 8))

os.makedirs("abstract", exist_ok=True)

for number, group in enumerate(GROUPS):
    # ICE = White share - group share
    ice = (df["White"] - df[group]).round(6)
    columns = {
        "ICE < -0.5": df[ice < -0.5],
        "ICE >= 0.5": df[ice >= 0.5],
        "Balanced": df[balanced],
        "Dataset median": df,
    }

    # Table: medians across tracts, with p values against ICE < -0.5 (Mann-Whitney U)
    # Dagger = p < 0.05
    low, high = columns["ICE < -0.5"], columns["ICE >= 0.5"]
    middle = columns["Balanced"]
    rows = [["Tracts, n", f"{len(low):,}", f"{len(middle):,}", "", f"{len(high):,}", "", f"{len(df):,}"]]
    for column, label, kind in KEY_STATS:
        rows.append([
            label,
            format_value(low[column].median(), kind),
            format_value(middle[column].median(), kind),
            p_value(low[column], middle[column]),
            format_value(high[column].median(), kind),
            p_value(low[column], high[column]),
            format_value(df[column].median(), kind),
        ])
    table = pd.DataFrame(rows, columns=[
        "Characteristic",
        "ICE < -0.5",
        "Balanced",
        "p (Balanced vs. ICE < -0.5)",
        "ICE >= 0.5",
        "p (ICE >= 0.5 vs. ICE < -0.5)",
        "Dataset median",
    ])
    print(f"Table {number + 1}. Tract characteristics, White vs. {group}")
    print(table.to_string(index=False))
    print()
    table.to_csv(f"abstract/table{number + 1}_{group.lower()}.csv", index=False,
                 encoding="utf-8-sig")  # so Excel shows the dagger correctly

    # Figure: percents use the left axis, income uses the right axis
    percent_ax = axes[number]
    dollar_ax = percent_ax.twinx()
    for i, (column, label, kind) in enumerate(figure_stats):
        ax = dollar_ax if kind == "dollars" else percent_ax
        for j, (title, color) in enumerate(BARS.items()):
            x = i + 0.17 * (j - 1)  # three bars centered on i
            value = columns[title][column].median()
            ax.bar(x, value, width=0.11, color=color, edgecolor="black", linewidth=0.5)
        ax.hlines(df[column].median(), i - 0.3, i + 0.3, color="black", linestyle="--", linewidth=0.8)

    percent_ax.set_title(f"White vs. {group}", fontsize=10, loc="left")
    percent_ax.set_ylabel("Median (%)", fontsize=8)
    percent_ax.set_ylim(0, 100)
    percent_ax.set_xticks(range(len(labels)), labels)
    dollar_ax.set_ylabel("Median household income ($)", fontsize=8)
    dollar_ax.set_ylim(0, INCOME_AXIS_MAX)
    dollar_ax.yaxis.set_major_formatter("{x:,.0f}")
    for ax in [percent_ax, dollar_ax]:
        ax.tick_params(labelsize=8)
        ax.spines["top"].set_visible(False)

# Legend
handles = [plt.Rectangle((0, 0), 1, 1, facecolor=color, edgecolor="black", linewidth=0.5)
           for color in BARS.values()]
handles.append(plt.Line2D([], [], color="black", linestyle="--", linewidth=0.8))
fig.legend(handles, [*BARS, "Dataset median"], loc="upper center", ncol=4, fontsize=8, frameon=False)

fig.tight_layout(rect=(0, 0, 1, 0.97))
fig.savefig("abstract/differences_bar.png", dpi=300)