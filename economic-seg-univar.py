import pandas as pd
import numpy as np
import statsmodels.api as sm
import matplotlib.pyplot as plt

main_seg_var = "Economic Segregation"

plot_cols = [
    "Met_Colon_Screen",
    "Met_Breast_Screen"
]

df = pd.read_json(
    "us-data/us_data.jsonl",
    lines=True,
    dtype={"GEOID": str}
)

# -----------------------------
# Data typing
# -----------------------------

for col in df.columns:
    if col != "GEOID":
        df[col] = pd.to_numeric(df[col], errors="coerce")

nan_counts = df.isna().sum()
nan_counts = nan_counts[nan_counts > 0]

if len(nan_counts):
    print(nan_counts.to_string())
else:
    print("No NaN values.")

# -----------------------------
# Economic segregation groups
# -----------------------------

SEG_GROUPS = ["A", "B", "C", "D", "E"]

SEG_CUTOFFS = [-0.5, -0.25, 0.25, 0.5]

df["segregation_q"] = pd.cut(
    df[main_seg_var],
    bins=[-np.inf, *SEG_CUTOFFS, np.inf],
    labels=SEG_GROUPS,
    right=False
)

X_AXIS_LABELS = (
    [f"< {SEG_CUTOFFS[0]:.2f}"] +
    [
        f"[{SEG_CUTOFFS[i-1]:.2f}, {SEG_CUTOFFS[i]:.2f})"
        for i in range(1, len(SEG_CUTOFFS))
    ] +
    [f">= {SEG_CUTOFFS[-1]:.2f}"]
)

print("\segregation cutoffs:")
print(SEG_CUTOFFS)

# -----------------------------
# Model each outcome
# -----------------------------

for outcome in plot_cols:

    print("\n" + "=" * 60)
    print(f"OUTCOME: {outcome}")
    print("=" * 60)

    subset = df.dropna(
        subset=[outcome, main_seg_var, "segregation_q"]
    ).copy()

    # Binary outcome based on median
    outcome_median = subset[outcome].median()

    subset["outcome_binary"] = (
        subset[outcome] >= outcome_median
    ).astype(int)

    # -----------------------------
    # Create indicator variables
    # A = reference group
    # -----------------------------

    for seg in SEG_GROUPS[1:]:
        subset[seg] = (
            subset["segregation_q"] == seg
        ).astype(int)

    X = sm.add_constant(subset[SEG_GROUPS[1:]])
    y = subset["outcome_binary"]

    # -----------------------------
    # Fit logistic model
    # -----------------------------

    try:
        model = sm.Logit(y, X).fit(disp=False)

    except (np.linalg.LinAlgError, ValueError):
        print("Model could not be fit.")
        continue

    # -----------------------------
    # Extract OR + 95% CI
    # -----------------------------

    odds_ratios = [1.0]
    ci_lower = [1.0]
    ci_upper = [1.0]

    for seg in SEG_GROUPS[1:]:

        beta = model.params[seg]
        conf = model.conf_int().loc[seg]

        odds_ratios.append(np.exp(beta))
        ci_lower.append(np.exp(conf[0]))
        ci_upper.append(np.exp(conf[1]))

    # -----------------------------
    # Group sample sizes
    # -----------------------------

    group_n = (
        subset
        .groupby("segregation_q", observed=False)
        .size()
        .reindex(SEG_GROUPS, fill_value=0)
    )

    # -----------------------------
    # Plot
    # -----------------------------

    fig, ax = plt.subplots(
        figsize=(7, 4.5),
        constrained_layout=True
    )

    x = np.arange(1, len(SEG_GROUPS) + 1)

    ax.errorbar(
        x,
        odds_ratios,
        yerr=[
            np.array(odds_ratios) - np.array(ci_lower),
            np.array(ci_upper) - np.array(odds_ratios)
        ],
        fmt="o",
        markersize=5,
        linewidth=1.2,
        elinewidth=1.0,
        capsize=3,
        capthick=1.0
    )

    ax.axhline(
        1,
        linestyle="--",
        linewidth=0.9,
        alpha=0.7
    )

    ax.set_xticks(x)
    ax.set_xticklabels(X_AXIS_LABELS, fontsize=9)

    # Sample sizes below x-axis
    for xi, seg in zip(x, SEG_GROUPS):
        ax.annotate(
            f"n={group_n[seg]:,}",
            xy=(xi, 0),
            xycoords=("data", "axes fraction"),
            xytext=(0, -18),
            textcoords="offset points",
            ha="center",
            va="top",
            fontsize=8,
            color="dimgray"
        )

    ax.set_xlabel(
        main_seg_var,
        fontsize=10,
        labelpad=25
    )

    ax.set_ylabel(
        "Odds Ratio",
        fontsize=10
    )

    ax.set_title(
        f"Odds of {outcome} ≥ Median ({outcome_median:.3f})",
        fontsize=12,
        fontweight="bold"
    )

    ax.set_yscale("log")

    ax.grid(
        axis="y",
        which="major",
        linewidth=0.6,
        alpha=0.25
    )

    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)

    ax.tick_params(
        axis="both",
        labelsize=9,
        length=3
    )

    plt.show()

    # -----------------------------
    # Print model information
    # -----------------------------

    print(f"\nN = {len(subset):,}")
    print("A reference: OR = 1.000")

    for seg, or_value, low, high in zip(
        SEG_GROUPS,
        odds_ratios,
        ci_lower,
        ci_upper
    ):
        print(
            f"{seg}: OR = {or_value:.4f} "
            f"(95% CI {low:.4f}-{high:.4f}), "
            f"n={group_n[seg]:,}"
        )