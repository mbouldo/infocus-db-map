import json
import pandas as pd
import matplotlib.pyplot as plt

PATH = "us-data/us_data.jsonl"
RACES = ["White", "Black", "AIAN", "Asian", "NHOPI", "Hispanic", "Other_Races"]
BINS = [-1, -0.50, 0, 0.5, 1]

# NYC county GEOID prefixes
NYC_PREFIXES = ("36005", "36047", "36061", "36081", "36085")
# 36005	Bronx County	The Bronx
# 36047	Kings County	Brooklyn
# 36061	New York County	Manhattan
# 36081	Queens County	Queens
# 36085	Richmond County	Staten Island

# ---- load only NYC columns we need ----
rows = []

with open(PATH, "r") as file:
    for line in file:
        row = json.loads(line)
        geoid = str(row.get("GEOID", ""))

        if not geoid.startswith(NYC_PREFIXES):
            continue

        rows.append({
            "GEOID": geoid,
            "Racial Segregation": row.get("Racial Segregation"),
            **{r: row.get(r) for r in RACES}
        })

df = pd.DataFrame(rows)

print(f"NYC total (n): {len(df):,}")
print(f"loaded {len(df):,} tracts; missing Racial Segregation: "
      f"{df['Racial Segregation'].isna().sum():,}")
df = df.dropna(subset=["Racial Segregation"])

# ---- bin by ICE (Racial Segregation) ----
labels = [f"({BINS[i]}, {BINS[i+1]}]" for i in range(len(BINS) - 1)]
df["ICE_bin"] = pd.cut(df["Racial Segregation"], bins=BINS, labels=labels,
                       include_lowest=True)

# ---- plot: 2 rows x 3 columns ----
fig, axes = plt.subplots(2, 3, figsize=(15, 10), sharey=True)
axes = axes.flatten()

colors = plt.cm.tab10(range(len(RACES)))

# Order: negative bins on top, positive bins on bottom
plot_order = [
    labels[0], labels[1], labels[2], labels[3]
]

for ax, label in zip(axes, plot_order):
    sub = df[df["ICE_bin"] == label]
    data = [sub[r].dropna().values for r in RACES]

    bp = ax.boxplot(
        data, whis=(5, 95), showfliers=False, patch_artist=True,
        widths=0.4,
        medianprops=dict(color="black", linewidth=1.5)
    )

    for i, med_line in enumerate(bp["medians"], start=1):
        med = med_line.get_ydata()[0]
        ax.text(i + 0.23, med, f"{med * 100:.0f}",
                fontsize=8, va="center", ha="left", color="black")

    for patch, c in zip(bp["boxes"], colors):
        patch.set_facecolor(c)
        patch.set_alpha(0.7)

    ax.set_xticks(range(1, len(RACES) + 1))
    ax.set_xticklabels(RACES, rotation=45, ha="right")
    ax.set_title(f"{label}\n(n={len(sub):,} tracts)")
    ax.grid(axis="y", alpha=0.3)
    ax.tick_params(axis="y", labelleft=True)

axes[0].set_ylabel("Proportion of tract population")
axes[3].set_ylabel("Proportion of tract population")

fig.suptitle(
    "Racial composition by Racial Segregation (ICE) bin\n"
    "box = Q1–Q3, line = median, whiskers = 5th–95th percentile",
    y=1.02
)

plt.tight_layout()
plt.savefig("ice_race_distribution.png", dpi=200, bbox_inches="tight")
plt.show()