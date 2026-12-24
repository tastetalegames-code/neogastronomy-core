# Contributing

1. Open an issue describing the problem, expected behavior and a fictional minimal reproduction. Search existing issues first.
2. Fork the repository and create a focused branch. Use Node.js 22 or newer; no package installation is needed.
3. Add a regression test in `tests/` for calculation changes. Run `npm test`. For UI changes, serve the repository locally and test keyboard navigation, invalid inputs and mobile width.
4. Open a pull request describing the rationale, assumptions, tests run and any changed public behavior. Do not include sensitive business information, customer records, credentials or material you do not have permission to contribute.

Keep the core dependency-free and transparent. Avoid changes unrelated to the issue. Contributions must be compatible with the existing AGPL v3 license. By submitting a contribution, confirm you have the right to submit it under that license. Do not paste proprietary source, protected datasets or third-party spreadsheets.

When changing `index.html`, `demo.css`, `demo.mjs` or `src/costing.mjs`, run `npm run build:offline` before `npm test` and include the updated offline HTML in the pull request. The test command checks that the generated artifact matches the source.

Non-developers can contribute through the [validation exercise](docs/validation.md). Reports of actual results, including failed tests, are useful; please do not submit invented feedback.
