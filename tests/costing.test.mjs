// SPDX-License-Identifier: AGPL-3.0-only
import test from 'node:test';
import assert from 'node:assert/strict';
import { ingredientCost, recipeCost, breakEvenPortions } from '../src/costing.mjs';
const ingredient = {usableQuantity: 2, unitPrice: 10, yieldPercent: 80};
const recipe = {ingredients: [ingredient, {usableQuantity: 1, unitPrice: 6}], basePortions: 4, targetPortions: 8, labor: 2, otherVariable: 1, allocatedFixed: 2, sellingPrice: 15};
test('yield and scaling', () => assert.deepEqual(ingredientCost(ingredient, 4, 8), {scaledQuantity: 4, purchaseQuantity: 5, cost: 50}));
test('100 percent yield and downscaling', () => assert.deepEqual(ingredientCost({usableQuantity: 2, unitPrice: 10}, 4, 2), {scaledQuantity: 1, purchaseQuantity: 1, cost: 10}));
test('zero quantity or price', () => {assert.equal(ingredientCost({...ingredient, usableQuantity: 0}, 4, 8).cost, 0); assert.equal(ingredientCost({...ingredient, unitPrice: 0}, 4, 8).cost, 0);});
test('multiple ingredient totals and margins', () => {const r = recipeCost(recipe); assert.equal(r.batchFoodCost, 62); assert.equal(r.foodCost, 7.75); assert.equal(r.variableCost, 10.75); assert.equal(r.fullCost, 12.75); assert.equal(r.contribution, 4.25); assert.equal(r.estimatedProfit, 2.25); assert.ok(Math.abs(r.foodCostPercent - 51.6666666667) < 1e-9);});
test('scale changes batch total but not per-portion results', () => {const r = recipeCost({...recipe,targetPortions: 16}); assert.equal(r.batchFoodCost, 124); assert.equal(r.foodCost, recipeCost(recipe).foodCost);});
test('zero selling price yields unavailable percentage and negative contribution', () => {const r = recipeCost({...recipe,sellingPrice: 0}); assert.equal(r.foodCostPercent, null); assert.equal(r.contribution, -10.75);});
test('invalid yields', () => {for (const y of [0,-1,101,NaN,Infinity,'80']) assert.throws(() => ingredientCost({...ingredient,yieldPercent:y},4,8), RangeError);});
test('invalid quantities, prices and portions', () => {for(const v of [-1,NaN,Infinity,'2']) {assert.throws(()=>ingredientCost({...ingredient,usableQuantity:v},4,8),RangeError); assert.throws(()=>ingredientCost({...ingredient,unitPrice:v},4,8),RangeError);} assert.throws(()=>ingredientCost(ingredient,0,8),RangeError); assert.throws(()=>ingredientCost(ingredient,4,0),RangeError);});
test('missing ingredients or invalid extras', () => {assert.throws(()=>recipeCost({...recipe,ingredients:[]}),RangeError); assert.throws(()=>recipeCost({...recipe,labor:-1}),RangeError);});
test('no overflow', () => assert.throws(()=>ingredientCost({usableQuantity:1e308,unitPrice:100},1,1),RangeError));
test('break-even rounds up and handles zero fixed cost', () => {assert.equal(breakEvenPortions(100,15,10.75),24); assert.equal(breakEvenPortions(0,15,10),0);});
test('break-even unavailable without positive contribution', () => {assert.equal(breakEvenPortions(100,10,10),null); assert.equal(breakEvenPortions(100,9,10),null); assert.throws(()=>breakEvenPortions(-1,20,10),RangeError);});
