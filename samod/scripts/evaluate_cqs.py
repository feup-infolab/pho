"""Assess the answerability of competency questions using SPARQL queries."""

import os
from pathlib import Path
import pytest
from rdflib import Graph
from owlrl import DeductiveClosure, OWLRL_Semantics

def pytest_generate_tests(metafunc):
    opt = metafunc.config.getoption

    if "abox_file" in metafunc.fixturenames:
        print(opt("--abox-dir"))
        files = sorted(Path(opt("--abox-dir")).glob("*.ttl"))
        metafunc.parametrize("abox_file", files, scope="module")
    if "query_file"in metafunc.fixturenames:
        files = sorted(Path(opt("--queries-dir")).glob("*.rq"))
        metafunc.parametrize("query_file", files)

def load_graph(tbox_file, abox_file):
    """Load the ontology and instance data into an RDF graph."""
    graph = Graph()
    graph.parse(tbox_file, format="turtle")
    graph.parse(abox_file, format="turtle")

    # Infer triples
    DeductiveClosure(OWLRL_Semantics).expand(graph)

    return graph

@pytest.fixture(scope="module")
def graph(request, abox_file):
    """Returns the RDF graph for the test suite."""
    tbox_file = Path(request.config.getoption("--tbox"))
    return load_graph(tbox_file, abox_file)

def test_competency_questions(graph, abox_file, query_file):
    """Run each query on each ABox and check if it returns results."""
    results = list(graph.query(query_file.read_text(encoding="UTF-8")))

    print(f"\n{abox_file.stem} / {query_file.stem}: {len(results)} results returned")
    if results:
        print(f"Sample row: {results[0]}")

    assert len(results) > 0, f"{query_file.stem} returned no results for {abox_file.stem}"