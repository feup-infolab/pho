# Personal Health Knowledge Graph Explorer

An interface for visualizing personal health knowledge graphs and executing SPARQL queries.

## Features

* **Interactive Graph Visualization:** Explore concepts and relationships visually.
* **SPARQL Query Editor:** Write, execute, and inspect results from custom SPARQL queries.

## Usage

You can use the hosted version directly at [https://w3id.org/pho/ui/](https://w3id.org/pho/ui/) or run it locally:

1. Select an individual.
2. Interact with the rendered graph by zooming, dragging nodes, or clicking elements to inspect their properties.
3. Choose a custom query to inspect.
4. Type a query in the editor (for example, `SELECT * WHERE { ?s ?p ?o } LIMIT 25`) and click **Run**.

## Local Development

No build step or dependencies are required, though a local HTTP server is needed to load the WebAssembly (`.wasm`) assets:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## License

This project is licensed under the [MIT LICENSE](LICENSE). Note that the user interface code was largely generated using AI tools.

## Acknowledgments

The user interface was generated with assistance from [Anthropic Claude](https://anthropic.com) and [OpenAI ChatGPT](https://chatgpt.com/) with custom data, queries, and minor manual adjustments.