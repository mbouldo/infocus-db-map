import pandas as pd
import matplotlib.pyplot as plt

PATH = "us-data/us_data.jsonl"
NYC_ONLY = False
NYC_COUNTIES = ["36005", "36047", "36061", "36081", "36085"]
GROUPS = ["Black", "Hispanic", "Asian"]

# Load tracts, dropping any with no population or missing race data
df = pd.read_json(PATH, lines=True, dtype={"GEOID": str})
if NYC_ONLY:
    df = df[df["GEOID"].str[:5].isin(NYC_COUNTIES)]
df = df[df["Total"] > 0].dropna(subset=["White"] + GROUPS)

# One histogram per group
fig, axes = plt.subplots(3, 1, figsize=(6.5, 7.5), sharey=True)
bins = [i / 20 for i in range(-20, 21)]  # -1 to 1 in steps of 0.05

for ax, group in zip(axes, GROUPS):
    # ICE = White share - group share
    ice = (df["White"] - df[group]).round(6)
    df["ICE_" + group] = ice

    ax.set_title(f"White vs. {group} (N = {len(ice):,})", fontsize=9)
    ax.set_ylabel("Number of tracts", fontsize=8)
    ax.set_xticks([-1, -0.5, -0.25, 0, 0.25, 0.5, 1])
    ax.set_xlim(-1, 1)
    ax.tick_params(labelsize=8)

    for cutoff in [-0.5, -0.25, 0.25, 0.5]:
        ax.axvline(cutoff, color="black", linestyle="--", linewidth=0.7)

    # Label, lower cutoff, upper cutoff, color (lower is included, upper is not)
    bands = [
        (f"Predominantly\n{group}", -1, -0.5, "#58799b"),
        (f"More\n{group}", -0.5, -0.25, "#9ab3cc"),
        ("Similar\nshares", -0.25, 0.25, "#f2f4f6"),
        ("More\nWhite", 0.25, 0.5, "#e7b378"),
        ("Predominantly\nWhite", 0.5, 1.01, "#e2933a"),  # 1.01 so that ICE = 1 is counted
    ]
    for label, low, high, color in bands:
        in_band = ice[(ice >= low) & (ice < high)]
        ax.hist(in_band, bins=bins, color=color, edgecolor="black", linewidth=0.5)

        n = len(in_band)
        percent = 100 * n / len(ice)
        middle = (low + high) / 2
        ax.text(middle, 0.96, f"{label}\nn = {n:,}\n({percent:.1f}%)", fontsize=7.5,
                ha="center", va="top", transform=ax.get_xaxis_transform())

# Leave room above the bars for the labels
axes[0].set_ylim(top=axes[0].get_ylim()[1] * 1.6)
axes[-1].set_xlabel("Index of Concentration at the Extremes (ICE)", fontsize=8)

fig.tight_layout()
fig.savefig("abstract/us/ice_histogram.png", dpi=300)