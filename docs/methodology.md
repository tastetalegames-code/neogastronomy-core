# Calculation methodology

All amounts are expressed in one currency; the calculator does not convert currencies. For each ingredient, enter usable (edible) quantity in the original recipe, unit purchase price and usable yield as a percentage from greater than zero through 100. Purchase price must be expressed in the same unit as quantity. For example, a price per kg cannot be combined with a quantity in grams without conversion.

| Metric | Formula |
| --- | --- |
| Scaled usable quantity | Base usable quantity × target portions ÷ base portions |
| Required purchase quantity | Scaled usable quantity ÷ (yield percentage ÷ 100) |
| Ingredient cost | Required purchase quantity × unit purchase price |
| Batch food cost | Sum of ingredient costs |
| Food cost per portion | Batch food cost ÷ target portions |
| Variable cost per portion | Food cost + variable labor + other variable costs |
| Full estimated cost per portion | Variable cost + allocated fixed cost per portion |
| Food cost percentage | Food cost per portion ÷ tax-exclusive selling price × 100 |
| Contribution per portion | Selling price − variable cost per portion |
| Estimated profit per portion | Selling price − full estimated cost |
| Break-even portions per period | Ceiling(period fixed costs ÷ contribution per portion) |

Zero selling price makes the food cost percentage unavailable. A nonpositive contribution makes break-even unavailable. A positive contribution with zero fixed costs has a break-even of zero. The library rejects negative, nonfinite or missing numeric inputs and yields outside the valid interval. Recipe sizes must be positive. Units are supplied by the user, not converted automatically. Monetary results use binary floating point without intermediate rounding; the UI rounds displayed values only. Use appropriately validated decimal methods for accounting-grade calculations.

Labor is treated as variable only if entered as a variable per-portion cost. Allocation and total period fixed costs are separate inputs; the former estimates full cost, the latter determines break-even. Never include the same expense in both variable and fixed categories. The break-even model assumes constant unit economics, a single product, a consistent period, and no capacity constraints. Yield is a user-provided preparation yield, not a measured database value. The examples are invented and do not represent supplier prices. The workbook is a limited independent example, not a restaurant's operational records.
