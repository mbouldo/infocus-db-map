import json
import sys

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd

NYC_PREFIXES = ("36005", "36047", "36061", "36081", "36085")
COMPARE_GROUPS = ["Black", "Hispanic", "Asian"]    # one graph each
BALANCED_LIMIT = 0.25
BALANCED_GROUPS = ["White", "Black", "Hispanic", "Asian"]

CUTOFFS = [-0.5, -0.25, 0.25, 0.5]
BIN_WIDTH = 0.05                                   # keep 0.25 a multiple of this
# Each band includes its lower cutoff, e.g. -0.25 <= ICE < 0.25 is "Similar shares"
BANDS = ["{g}\nconcentrated", "Leans\n{g}", "Similar\nshares", "Leans\nWhite", "White\nconcentrated"]


def load(path, nyc_only=True):
    with open(path) as f:
        df = pd.DataFrame([json.loads(line) for line in f if line.strip()])
    df["GEOID"] = df["GEOID"].astype(str).str.zfill(11)
    if nyc_only:
        df = df[df["GEOID"].str.startswith(NYC_PREFIXES)]
    if df.empty:
        sys.exit("No tracts left. If the file has no NYC tracts, run with --all.")
    return df.reset_index(drop=True)


def band_index(ice):
    return np.digitize(np.round(ice, 9), CUTOFFS)


def add_ice(df):
    """Add ICE_<group> and Band_<group>. Tracts with no population or shares stay blank."""
    out = df[["GEOID", "Total", *BALANCED_GROUPS]].copy()
    shares = out[BALANCED_GROUPS].apply(pd.to_numeric, errors="coerce")
    shares = shares.where(pd.to_numeric(out["Total"], errors="coerce") > 0)
    for g in COMPARE_GROUPS:
        ice = shares["White"] - shares[g]
        out[f"ICE_{g}"] = ice
        names = np.array([b.format(g=g).replace("\n", " ") for b in BANDS], dtype=object)
        out[f"Band_{g}"] = [names[band_index(v)] if pd.notna(v) else None for v in ice]
    # Balanced: every pair of groups within +/- BALANCED_LIMIT, i.e. max share - min share
    spread = shares.max(axis=1, skipna=False) - shares.min(axis=1, skipna=False)
    out["Balanced"] = spread.round(9) <= BALANCED_LIMIT
    return out


def summarize(scores):
    rows = []
    for g in COMPARE_GROUPS:
        ice = scores[f"ICE_{g}"].dropna()
        counts = np.bincount(band_index(ice), minlength=5)
        row = {"Comparison": f"White vs {g}", "Tracts": len(ice),
               "Median": ice.median(), "Mean": ice.mean()}
        for label, c in zip(["< -0.5", "-0.5 to -0.25", "-0.25 to 0.25", "0.25 to 0.5", ">= 0.5"], counts):
            row[f"{label}, n (%)"] = f"{c:,} ({c / max(len(ice), 1):.1%})"
        rows.append(row)
    return pd.DataFrame(rows)


def plot(scores, out_base):
    """Three-panel histogram, 6.5 in wide, saved as PNG (300 dpi) and PDF."""
    plt.rcParams.update({"font.family": "sans-serif",
                         "font.sans-serif": ["Arial", "Helvetica", "Liberation Sans", "DejaVu Sans"],
                         "font.size": 8, "axes.linewidth": 0.6, "pdf.fonttype": 42})
    edges = np.round(np.arange(-1, 1 + BIN_WIDTH / 2, BIN_WIDTH), 6)
    limits = [-1, *CUTOFFS, 1]
    fig, axes = plt.subplots(len(COMPARE_GROUPS), 1, figsize=(6.5, 7.5), sharex=True, sharey=True)
    peak = 0
    for ax, g, letter in zip(axes, COMPARE_GROUPS, "ABCDEFG"):
        ice = scores[f"ICE_{g}"].dropna().round(9)
        counts, _, _ = ax.hist(ice, bins=edges, color="#bfbfbf", edgecolor="black", linewidth=0.4)
        peak = max(peak, counts.max())
        for c in CUTOFFS:
            ax.axvline(c, color="black", lw=0.7, ls="--")
        n_band = np.bincount(band_index(ice), minlength=5)
        for i, (name, n) in enumerate(zip(BANDS, n_band)):
            ax.text((limits[i] + limits[i + 1]) / 2, 0.96,
                    f"{name.format(g=g)}\nn = {n:,}\n({n / len(ice):.1%})",
                    transform=ax.get_xaxis_transform(), ha="center", va="top", fontsize=7.5)
        ax.set_title(f"({letter}) White vs. {g} (N = {len(ice):,})", loc="left", fontsize=9)
        ax.set_ylabel("Number of tracts")
        ax.set_xticks([-1, *CUTOFFS[:2], 0, *CUTOFFS[2:], 1],
                      ["\u22121.0", "\u22120.5", "\u22120.25", "0", "0.25", "0.5", "1.0"])
        ax.yaxis.set_major_locator(matplotlib.ticker.MaxNLocator(5, integer=True))
        ax.tick_params(width=0.6, length=3, labelbottom=True)
        ax.spines[["top", "right"]].set_visible(False)
    axes[0].set_xlim(-1, 1)
    axes[0].set_ylim(0, peak * 1.6)                # headroom for the band labels
    axes[-1].set_xlabel("Index of Concentration at the Extremes (ICE)")
    fig.tight_layout(h_pad=1.5)
    fig.savefig(f"{out_base}.png", dpi=300, facecolor="white")
    fig.savefig(f"{out_base}.pdf")
    plt.close(fig)


def main():
    args = [a for a in sys.argv[1:] if a != "--all"]
    nyc_only = "--all" not in sys.argv
    df = load(args[0] if args else "us-data/us_data.jsonl", nyc_only)
    scores = add_ice(df)
    scores.to_csv("ice_scores.csv", index=False)
    summary = summarize(scores)
    summary.to_csv("ice_summary.csv", index=False)
    print(summary.round(3).to_string(index=False))
    print(f"\nBalanced tracts (all pairs within +/- {BALANCED_LIMIT}): {scores['Balanced'].sum():,}")
    missing = scores["ICE_Black"].isna().sum()
    if missing:
        print(f"Tracts with no population or race shares, left out: {missing:,}")
    if scores["ICE_Black"].notna().any():
        plot(scores, "ice_distribution")


if __name__ == "__main__":
    main()