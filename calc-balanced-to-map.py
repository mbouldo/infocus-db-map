import json
import sys
from itertools import combinations

PATH = sys.argv[1] if len(sys.argv) > 1 else "us-data/us_data.jsonl"
OUT = "balanced_tracts_dataset.js"

LIMIT = 0.25                                   # every pairwise ICE between -0.25 and +0.25
GROUPS = ["White", "Black", "Hispanic", "Asian"]

COUNTIES = {
    "36005": "Bronx County",
    "36047": "Kings County",
    "36061": "New York County",
    "36081": "Queens County",
    "36085": "Richmond County",
}

lines = ["GEOID\tCounty\tState\tmeasure\tvalue"]
n_balanced = 0

with open(PATH, "r") as file:
    for line in file:
        if not line.strip():
            continue
        row = json.loads(line)
        geoid = str(row.get("GEOID", ""))
        county = COUNTIES.get(geoid[:5])
        if county is None:
            continue                            # not NYC

        shares = [row.get(g) for g in GROUPS]
        if any(s is None for s in shares):
            continue                            # no race data: left off, shows black on the map

        # balanced = 1 if every pair of groups is within LIMIT of each other
        balanced = all(abs(a - b) <= LIMIT for a, b in combinations(shares, 2))
        n_balanced += balanced

        lines.append(f"{geoid}\t{county}\tNew York\tBalanced tract (1 = yes, 0 = no)\t{int(balanced)}")

tsv = "\n".join(lines)

js = f"""const datasetsObj = [
    {{
        name: "Balanced Tracts (White, Black, Hispanic, Asian ICE within +/-{LIMIT})",
        id: "balanced_tracts",
        data:`{tsv}`
    }}
];
"""

with open(OUT, "w") as f:
    f.write(js)

print(f"NYC tracts written: {len(lines) - 1:,}")
print(f"Balanced tracts (value 1): {n_balanced:,}")
print(f"Saved {OUT}")