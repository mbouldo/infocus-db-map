import json
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

PATH = "us-data/us_data.jsonl"
NYC_PREFIXES = ("36005", "36047", "36061", "36081", "36085")
BINS = [-1, -0.50, 0, 0.5, 1]
GROUPS = ["Black", "Hispanic", "Asian"]

rows = []
with open(PATH, "r") as file:
    for line in file:
        row = json.loads(line)
        geoid = str(row.get("GEOID", ""))
        if not geoid.startswith(NYC_PREFIXES):
            continue
        rows.append({
            "GEOID": geoid,
            "White": row.get("White"),
            **{g: row.get(g) for g in GROUPS},
        })

df = pd.DataFrame(rows).dropna()
total = len(df)

# ICE (White vs group) = share White - share group
for g in GROUPS:
    df[f"ICE_{g}"] = df["White"] - df[g]

# find the tallest bar across all three charts, so they share one y-scale
tallest = max(np.histogram(df[f"ICE_{g}"], bins=40, range=(-1, 1))[0].max()
              for g in GROUPS)

# ---- plot: one chart per group, stacked ----
fig, axes = plt.subplots(len(GROUPS), 1, figsize=(10, 13), sharex=True, sharey=True)

for ax, g in zip(axes, GROUPS):
    col = f"ICE_{g}"
    labels = [f"Mostly {g}", f"Leans {g}", "Leans White", "Mostly White"]
    df[f"Bucket_{g}"] = pd.cut(df[col], bins=BINS, labels=labels, include_lowest=True)
    counts = df[f"Bucket_{g}"].value_counts().reindex(labels)
    print(f"\n{g}\n{counts}")

    ax.hist(df[col], bins=40, range=(-1, 1), color="#4a6fa5")

    # dashed lines at the bucket edges
    for edge in BINS[1:-1]:
        ax.axvline(edge, color="grey", linestyle="--", linewidth=1)

    # bucket labels: x in data units, y as a fraction of the chart height
    for i, label in enumerate(labels):
        middle = (BINS[i] + BINS[i + 1]) / 2
        n = counts[label]
        ax.text(middle, 0.86, f"{label}\n{n} tracts ({n / total:.0%})",
                transform=ax.get_xaxis_transform(),
                ha="center", va="top", fontsize=9)

    # total in the top-left corner
    ax.text(0.01, 0.98, f"Total tracts: {total}", transform=ax.transAxes,
            ha="left", va="top", fontsize=10, fontweight="bold")

    ax.set_ylabel("Number of census tracts")
    ax.set_title(f"ICE White vs {g}, NYC census tracts")

axes[0].set_ylim(0, tallest * 1.45)   # shared, so this sets all three
axes[-1].set_xlabel("ICE  (-1 = all of that group,  +1 = all White)")
plt.tight_layout()
plt.show()