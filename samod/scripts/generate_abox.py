"""Instantiate ABox from FHIR-formatted data using YARRRML mappings defined for TBox modelet."""

import morph_kgc
import argparse
import os
from pathlib import Path
from rdflib import Namespace, OWL, RDF, RDFS, URIRef

def generate_abox(mapping_file, input_file):
    """Generate ABox from input file using a YARRRML mapping."""
    config = f"""
        [DataSource1]
        mappings: {mapping_file}
        file_path: {input_file}
    """
    return morph_kgc.materialize(config)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--mapping", type=Path, required=True, help="Path to YARRRML mapping file.")
    parser.add_argument("--input-dir", type=Path, required=True, help="Directory with curated Synthea data.")
    parser.add_argument("--output-dir", type=Path, required=True, help="Directory to save generated ABox files.")

    args = parser.parse_args()

    # Validate paths
    if not args.mapping.is_file():
        parser.error(f"Mapping file not found: {args.mapping}")
    if not args.input_dir.is_dir():
        parser.error(f"Input directory not found: {args.input_dir}")
    if not args.output_dir.is_dir():
        os.makedirs(args.output_dir)

    namespaces = {
        "fhir": Namespace("http://hl7.org/fhir/"),
        "prov": Namespace("http://www.w3.org/ns/prov#"),
        "time": Namespace("http://www.w3.org/2006/time#"),
        "w5": Namespace("http://hl7.org/fhir/w5#"),
        "pho": Namespace("http://example.org/core/"),
        "pho_data": Namespace("http://example.org/data/")
    }

    for filename in os.listdir(args.input_dir):
        print(f"Processing {filename}...")

        graph = generate_abox(args.mapping, os.path.join(args.input_dir,filename))

        for prefix, namespace in namespaces.items():
             graph.bind(prefix, namespace)

        graph.bind("owl", OWL)

        pho_uri = URIRef("http://example.org/data/")
        graph.add((pho_uri, RDF.type, OWL.Ontology))
        graph.add((pho_uri, OWL.imports, URIRef("http://example.org/core/")))

        output_file = os.path.join(args.output_dir, f"{Path(filename).stem}.ttl")
        graph.serialize(destination=output_file, format="turtle")

        print(f"Saved to {output_file}\n")

if __name__ == "__main__":
     main()