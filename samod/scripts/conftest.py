# conftest.py

def pytest_addoption(parser):
    parser.addoption("--tbox", action="store", help="Path to TBox modelet.")
    parser.addoption("--abox-dir", action="store", help="Directory with ABoxes.")
    parser.addoption("--queries-dir", action="store", help="Directory to SPARQL queries.")