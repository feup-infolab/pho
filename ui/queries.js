// Example queries for the dropdown. Edit freely — SELECT only.
export const EXAMPLES = [
  { name: 'First 25 triples', q: `SELECT ?s ?p ?o WHERE { ?s ?p ?o } LIMIT 25` },
  { name: 'Classes and instance counts', q: `SELECT ?class (COUNT(?x) AS ?n) WHERE { ?x a ?class } GROUP BY ?class ORDER BY DESC(?n)` },
  { name: 'Conditions and medications', q: `PREFIX ex: <http://example.org/phkg#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
SELECT ?person ?condition ?medication WHERE {
  ?p ex:hasCondition ?c ; ex:takes ?m ; rdfs:label ?person .
  ?c rdfs:label ?condition . ?m rdfs:label ?medication .
}` },
  { name: 'Measurements over time', q: `PREFIX ex: <http://example.org/phkg#>
SELECT ?type ?value ?date WHERE { ?m a ex:Measurement ; ex:type ?type ; ex:value ?value ; ex:date ?date } ORDER BY ?date` },
];
