# NeoGastronomy Core

NeoGastronomy Core is an early-stage, open-source project for recipe costing and portion scaling. It provides transparent, reproducible calculations for culinary students, educators, small kitchens and developers building food-service tools.

## Try it (no installation needed)

1. Open [NeoGastronomy_Core_Offline.html](downloads/NeoGastronomy_Core_Offline.html) on GitHub and use **Download raw file** to save it.
2. Open the saved HTML file in a modern browser. The example recipe loads automatically. No server or account is needed.
3. Try the short [validation exercise](docs/validation.md) and share anonymized feedback in [GitHub Issues](https://github.com/tastetalegames-code/neogastronomy-core/issues).

The offline file is generated from the same calculation library and interface as the development demo. Its HTML, CSS and JavaScript are bundled locally; no external assets are required.

## Other formats

- [Interactive calculator](index.html): run locally using the instructions below.
- [Community Edition Excel workbook](examples/Community_Recipe_Costing.xlsx): a small independent template with fictional sample values.
- [Original Turkish offline prototype](neogastronomy-core.html): preserved from the initial project.

Clone or download the repository. With Node.js 22+ and Python 3 installed:

```sh
npm test
npm run build:offline # regenerate after editing the browser sources
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/` in your browser. The calculator runs without external services, analytics, accounts or runtime dependencies. The original Turkish HTML prototype can also be opened directly from disk.

## Use the library

```js
import { recipeCost, breakEvenPortions } from './src/costing.mjs';

const result = recipeCost({
  ingredients: [
    { usableQuantity: 2, unitPrice: 10, yieldPercent: 80 },
    { usableQuantity: 1, unitPrice: 6, yieldPercent: 100 }
  ],
  basePortions: 4, targetPortions: 8,
  labor: 2, otherVariable: 1, allocatedFixed: 2, sellingPrice: 15
});
console.log(result.batchFoodCost); // 62
console.log(result.foodCost); // 7.75
console.log(result.contribution); // 4.25
console.log(breakEvenPortions(100, 15, result.variableCost)); // 24
```

All costs use a single user-selected currency. Ingredient quantities and purchase prices must use matching units. Prices are tax-exclusive. Additional costs and selling price are per portion. See [calculation methodology](docs/methodology.md) for definitions, assumptions, exceptions and limitations.

## Project status

Initial development (0.1.1). The public scope is limited to foundational calculations, an example workbook, and a local demo. Automated tests are checked on every push and pull request; independent adoption and real-world validation are not yet established. This is not a bookkeeping or tax system. Results are estimates and depend on the accuracy of your inputs.

## Contribute

We welcome reproducible bug reports, tests, documentation improvements and accessible interface improvements. Read [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md) and the [roadmap](docs/roadmap.md). Do not attach private supplier, customer or restaurant records.

## License

This repository retains its existing GNU Affero General Public License v3 ([LICENSE](LICENSE)). The software is provided without warranty. Source is available in this repository. See the license for its terms.
