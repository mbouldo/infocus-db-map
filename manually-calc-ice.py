import json
import matplotlib.pyplot as plt
import numpy as np

races = [
    'White',
    'Black',
    'AIAN',
    'Asian',
    'NHOPI',
    'Hispanic',
    'Other_Races'
]

graph = []

with open('us-data/us_data.jsonl', 'r') as file:
    for line in file:
        row = json.loads(line)

        white = row.get('White', 0)
        black = row.get('Black', 0)

        ice = white - black

        if -0.25 <= ice <= 0.25:
            graph.append(row)

print(f"Rows included: {len(graph)}")

# Create 7 subplots
fig, axes = plt.subplots(4, 2, figsize=(14, 16))
axes = axes.flatten()

bins = np.linspace(0, 1, 11)

for i, race in enumerate(races):
    values = [row.get(race, 0) for row in graph]

    axes[i].hist(values, bins=bins, edgecolor='black')

    axes[i].set_title(race)
    axes[i].set_xlabel('Population Proportion')
    axes[i].set_ylabel('Frequency')

    axes[i].set_xlim(0, 1)
    axes[i].set_xticks(bins)
    axes[i].grid(axis='y', alpha=0.3)

# Remove unused subplot
fig.delaxes(axes[7])

plt.suptitle(
    'Racial/Ethnic Population Distributions (White/Black ICE: -0.25 to 0.25)',
    fontsize=14
)

plt.tight_layout()
plt.show()