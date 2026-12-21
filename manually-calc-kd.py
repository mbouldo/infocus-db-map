import json
import matplotlib.pyplot as plt
import numpy as np
from scipy.stats import gaussian_kde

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
        
        ice = row.get('White', 0) - row.get('Black', 0)

        if -0.25 <= ice <= 0.25:
            graph.append(row)

print(f"Rows included: {len(graph)}")

# KDE plot
plt.figure(figsize=(12, 7))

x = np.linspace(0, 1, 500)

for race in races:
    values = np.array([row.get(race, 0) for row in graph])

    # Remove invalid values
    values = values[np.isfinite(values)]

    if len(values) < 2 or np.std(values) == 0:
        continue

    kde = gaussian_kde(values)

    plt.plot(
        x,
        kde(x),
        label=race,
        linewidth=2
    )

plt.title('Racial/Ethnic Population Proportion Distributions')
plt.xlabel('Population Proportion')
plt.ylabel('Probability Density')

plt.xlim(0, 1)
plt.legend()
plt.grid(alpha=0.25)

plt.tight_layout()
plt.show()