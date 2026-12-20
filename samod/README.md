# PHO Development

This directory documents the iterative development of [Personal Health Ontology (PHO)](https://w3id.org/pho/) and contains its development artifacts.

## Directory structure

```
samod/
├── README.md
├── data/
│   ├── curated/               # Curated Synthea data
│   └── original/              # Synthea generated data
├── iterations/                # SAMOD iterations
└── scripts/
    ├── evaluate_cqs.py        # CQ-based evaluation
    ├── generate_abox.py       # ABox parsing
    └── validate_shacl.sh      # SHACL validation
```

## SAMOD iterations

The iterations documenting the development of PHO are available in [iterations/](iterations/README.md).

## Data

A description of the dataset in the motivation scenarios and to instantiate ABoxes is available in [data/](data/README.md).

## Reproducing the evaluation

The scripts and instructions to instantiate ABoxes, validate them against SHACL shapes, and assess competency questions answerability are available in [scripts/](scripts/README.md).

## License

The contents of this directory are distributed under the following licenses:

* `samod/data/` and `samod/iterations/`: Licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).
* `samod/scripts/`: Licenses under the [MIT License](samod/scripts/LICENSE).