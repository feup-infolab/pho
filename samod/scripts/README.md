# Scripts

This directory contains the scripts used to instantiate and validate ABoxes, along with assessing competency questions answerabilty.

## Requirements

The Python dependencies are listed in ``requirements.txt`` and can be installed using:

```
python3 install -r requirements.txt
```

## ABox instantiation

The `generate_abox.py` script generates RDF ABoxes from synthetic FHIR R4-formatted data using the YARRRML mapping in each iteration.

Run the following command from this directory:

```
python3 generate_abox.py \
    --input-dir ../data/curated/ \
    --output-dir ../iterations/iter0x/abox/ \
    --mapping ../iterations/iter0x/mappings/fhir-mapping.yml
```

**Note:** The script generates an ABox for every patient in the curated dataset. However, each iteration includes only the ABox corresponding to the patient described in its motivation scenario.

## ABox validation

The `validate_shacl.sh` script validates each iterations' ABox against the SHACL shapes.

Run the following command from this directory:

```
./validate_shacl.sh
```

## Competency questions assessment

The `evaluate_cqs.py` script assesses the answerability of the competency questions formulated as SPARL queries using the instantiated ABoxes.

Run the following command from this directory:

```
pytest evaluate_cqs.py -v -s \
    --tbox ../iterations/iter0x/tbox/tbox0x.ttl \
    --abox-dir ../iterations/iter0x/abox/ \
    --queries-dir ../iterations/iter0x/queries/
```

<p align="right">
  <a href="../README.md">← Return to PHO Development</a>
</p>