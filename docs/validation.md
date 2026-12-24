# Independent validation exercise

This short exercise is for culinary students, educators, practitioners and developers. It uses fictional inputs, so no private kitchen data is needed. It is an invitation to validate the early-stage project, not evidence that validation has already occurred.

## Start

Download the [standalone calculator](../downloads/NeoGastronomy_Core_Offline.html) using GitHub's **Download raw file** control. Open the saved file in a modern browser. Alternatively, use the [Community Edition workbook](../examples/Community_Recipe_Costing.xlsx) for food-cost calculations. The workbook does not cover labor, overhead or break-even.

## Check the sample

The browser calculator begins with 4 base portions and 8 target portions: 2 kg usable tomatoes at 10 per kg with 80% yield, and 1 L oil at 6 per L with 100% yield. Labor is 2 per portion, other variable costs 1, allocated fixed cost 2, selling price 15 and period fixed costs 100. All prices use the same fictional currency.

| Exercise | Expected output |
| --- | --- |
| Default sample | Batch 62; food per portion 7.75; variable cost 10.75; full cost 12.75; food cost 51.67%; contribution 4.25; estimated profit 2.25; break-even 24 portions |
| Set target portions to 16 | Batch 124; food per portion 7.75 |
| Set selling price to 0 | Food cost percentage and break-even unavailable |
| Set yield to 0 | Calculation must not return a valid estimate |
| Add a new ingredient, then remove it | The original calculation is restored after clicking Calculate |

For the spreadsheet, check batch 62, food per portion 7.75, food cost 51.7% and the scaling exercise. Entering zero yield should flag the input, not return a misleading cost.

## Report what you observed

- Were the steps understandable without help?
- Which expected values matched? Did any mismatch? Include fictional inputs and your observed output.
- Was the calculator useful for a lesson, recipe exercise or another task? Describe the task without naming a restaurant or student.
- What one improvement would help most?
- Optionally state the browser or spreadsheet application and version, and your broad role (student, educator, kitchen practitioner, developer). No names, contact details, real invoices or other personal data are required.

Open a [feedback issue](https://github.com/tastetalegames-code/neogastronomy-core/issues/new/choose) with the results you actually observed. GitHub issues are public. Report security concerns through the guidance in [SECURITY.md](../SECURITY.md).
