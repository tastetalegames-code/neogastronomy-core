// SPDX-License-Identifier: AGPL-3.0-only
// NeoGastronomy Core: dependency-free, currency-neutral recipe costing.
function number(value, name, min = 0, strict = false) {
  if (typeof value !== 'number' || !Number.isFinite(value) ||
      (strict ? value <= min : value < min)) {
    throw new RangeError(`${name} must be a finite number ${strict ? 'greater than' : 'at least'} ${min}`);
  }
  return value;
}
function finite(value) {
  if (!Number.isFinite(value)) throw new RangeError('Calculation exceeds numeric range');
  return value;
}

/** Quantities and purchase prices must use the same unit; yield is a percent. */
export function ingredientCost({ usableQuantity, unitPrice, yieldPercent = 100 }, basePortions, targetPortions) {
  number(usableQuantity, 'Usable quantity'); number(unitPrice, 'Unit price');
  number(yieldPercent, 'Yield', 0, true);
  if (yieldPercent > 100) throw new RangeError('Yield cannot exceed 100%');
  number(basePortions, 'Base portions', 0, true); number(targetPortions, 'Target portions', 0, true);
  const scaledQuantity = finite(usableQuantity * (targetPortions / basePortions));
  const purchaseQuantity = finite(scaledQuantity / (yieldPercent / 100));
  return { scaledQuantity, purchaseQuantity, cost: finite(purchaseQuantity * unitPrice) };
}

/** All additional costs and selling price are per portion, in one currency. */
export function recipeCost({ ingredients, basePortions, targetPortions, labor = 0,
  otherVariable = 0, allocatedFixed = 0, sellingPrice = 0 }) {
  if (!Array.isArray(ingredients) || !ingredients.length) throw new RangeError('At least one ingredient is required');
  for (const [label, value] of Object.entries({ labor, otherVariable, allocatedFixed, sellingPrice })) number(value, label);
  const lines = ingredients.map(item => ({ ...item, ...ingredientCost(item, basePortions, targetPortions) }));
  const batchFoodCost = finite(lines.reduce((sum, line) => sum + line.cost, 0));
  const foodCost = finite(batchFoodCost / targetPortions);
  const variableCost = finite(foodCost + labor + otherVariable);
  const fullCost = finite(variableCost + allocatedFixed);
  return { lines, batchFoodCost, foodCost, variableCost, fullCost,
    foodCostPercent: sellingPrice === 0 ? null : finite(foodCost / sellingPrice * 100),
    contribution: finite(sellingPrice - variableCost), estimatedProfit: finite(sellingPrice - fullCost) };
}

/** Fixed costs must cover a defined period; contribution is per portion. */
export function breakEvenPortions(fixedCosts, sellingPrice, variableCost) {
  number(fixedCosts, 'Fixed costs'); number(sellingPrice, 'Selling price'); number(variableCost, 'Variable cost');
  const contribution = sellingPrice - variableCost;
  if (contribution <= 0) return null;
  const portions = finite(Math.ceil(fixedCosts / contribution));
  if (!Number.isSafeInteger(portions)) throw new RangeError('Break-even exceeds safe integer range');
  return portions;
}
