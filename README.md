# Personal Health Ontology

[![DOI](https://img.shields.io/badge/DOI-10.25747%2FDRV1--Z877-blue)](https://doi.org/10.25747/DRV1-Z877)

The Personal Health Ontology (PHO) is a lightweight ontology built on Health Level Seven (HL7) Fast Healthcare Interoperability Resources (FHIR), an international standard for interoperable health data exchange. PHO supports the access, management, and retrieval of personal health information and provides a semantic foundation for its integration into LLM-based conversational systems.

## Persistent identifiers

| Resource | Link |
| --- | --- |
| Ontology IRI | <https://w3id.org/pho/> |
| Version IRI | <https://w3id.org/pho/1.0.0> |
| Documentation | <https://w3id.org/pho/> |
| SHACL shapes | <https://w3id.org/pho/shapes> |
| Query interface | <https://w3id.org/pho/query> |
| Latest version | 1.0.0 |

## Repository structure

```text
├── docs/              # Generated ontology documentation (Widoco)
├── ontology/          # Ontology files
│   ├── ontology.ttl   # Latest release (v1.0.0)
│   └── versions/      # All released versions
├── shacl/             # SHACL shapes to validate instantiation of PHO
├── samod/             # Artifacts of the iterative development (SAMOD)
└── ui/                # Web interface to explore and query knowledge graphs
```

## Architecture

PHO reuses the [HL7 FHIR R5](https://hl7.org/fhir/R5/downloads.html), W3C [PROV-O](http://www.w3.org/TR/prov-o/), and [OWL-Time](https://www.w3.org/TR/owl-time/) ontologies. The ontology is organized around eight top-level classes: **prov:Agent**, **prov:Activity**,  **prov:Location**, **prov:Influence**, **prov:Role**, **prov:Entity**, **time:TemporalEntity**, and **fhir:DataType**. The figure below shows a simplified high-level architecture of the ontology.

![PHO architecture](docs/resources/architecture.png)

## Development and evaluation

PHO was developed iteratively following the [Simplified Agile Methodology for Ontology Development (SAMOD)](https://github.com/essepuntato/samod). The [`samod/`](samod/README.md) folder contains the artefacts produced during development and the resources needed to reproduce the evaluation:

* Motivating scenarios and competency questions;
* Conceptual models and TBox modelets;
* SHACL shapes;
* Synthetic patient data, YARRRML mappings and ABoxes;
* Scripts for ABox generation, SHACL validation and competency question evaluation.

**See [`samod/README.md`](samod/README.md) for the requirements and instructions on reproducing the evaluation.**

## Query interface

We provide a [query interface](https://w3id.org/pho/query) for exploring personal health knowledge graphs and querying them with predefined SPARQL queries.

**See [`ui/README.md`](ui/README.md) for further details.**

## Citation

If you use PHO, please cite:

```bibtex
@misc{pho2026,
  author    = {Dias, Mariana and Teixeira Lopes, Carla},
  title     = {{Personal Health Ontology (PHO): A FHIR-Based Semantic Model for Personal Health Information Management}},
  year      = {2026},
  version   = {1.0.0},
  publisher = {INESCTEC},
  doi       = {10.25747/DRV1-Z877},
  url       = {https://doi.org/10.25747/DRV1-Z877}
}
```