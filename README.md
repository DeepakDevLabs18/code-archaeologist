# Code Archaeologist

Find definitions, imports and likely call paths across source files.

[Open tool](https://deepakdevlabs18.github.io/reverse-engineering-toolkit/code-archaeologist/) · [All tools](https://github.com/DeepakDevLabs18/reverse-engineering-toolkit)

Paste code or choose Python, JS, Java or C# files. Line numbers refer to joined input. Pattern matching can miss complex syntax or confuse same-name methods.

Select **Try a sample**, inspect the report, then clear the example and try your own input. Save a JSON report locally.

## Run locally

[Download ZIP](https://github.com/DeepakDevLabs18/code-archaeologist/archive/refs/heads/main.zip), extract the folder and open **index.html**. No build or account required. The linked demo is hosted in the shared toolkit.

Inputs stay in your browser. Check reports for private data before sharing.

## Development

Run `node test.mjs` with Node 22 or later. The analysis lives in tool.js and the browser controls live in app.js.

[MIT license](LICENSE)
