// SPDX-License-Identifier: AGPL-3.0-only
import { recipeCost, breakEvenPortions } from './src/costing.mjs';
const $ = id => document.getElementById(id);
const body = $('ingredients');
const number = element => element.value.trim() === '' ? NaN : Number(element.value);
const format = value => value === null ? 'N/A' : value.toLocaleString('en-US', {minimumFractionDigits:2,maximumFractionDigits:2});
function addRow(values = ['', 'kg', 0, 0, 100]) {
  const row = body.insertRow();
  ['Ingredient','Unit','Usable quantity','Price per unit','Yield percent'].forEach((label,i) => {
    const field = document.createElement('input');
    field.type = i < 2 ? 'text' : 'number'; field.required = true;
    field.setAttribute('aria-label', label); field.value = values[i];
    if(i>=2){field.min = i===4 ? '0.001':'0'; field.step='any'; if(i===4) field.max='100';}
    row.insertCell().append(field);
  });
  const remove = document.createElement('button');remove.textContent='Remove';remove.className='remove';remove.type='button';
  remove.addEventListener('click',()=>{if(body.rows.length===1){$('error').textContent='Keep at least one ingredient.';return;}row.remove();clear();});
  row.insertCell().append(remove);
}
function clear(){ $('results').replaceChildren();$('detail').replaceChildren();$('error').textContent=''; }
function calculate(){
  clear();
  try {
    const ingredients = Array.from(body.rows, row => {
      const [name,unit,q,p,y]=row.querySelectorAll('input');
      if(!name.value.trim()||!unit.value.trim()) throw new Error('Enter an ingredient and unit.');
      return {name:name.value.trim(),unit:unit.value.trim(),usableQuantity:number(q),unitPrice:number(p),yieldPercent:number(y)};
    });
    const r = recipeCost({ingredients,basePortions:number($('base')),targetPortions:number($('target')),labor:number($('labor')),otherVariable:number($('other')),allocatedFixed:number($('allocation')),sellingPrice:number($('price'))});
    const be=breakEvenPortions(number($('fixed')),number($('price')),r.variableCost);
    const metrics=[['Batch food cost',format(r.batchFoodCost)],['Food / portion',format(r.foodCost)],['Variable / portion',format(r.variableCost)],['Full / portion',format(r.fullCost)],['Food cost %',r.foodCostPercent===null?'N/A':format(r.foodCostPercent)+'%'],['Contribution / portion',format(r.contribution)],['Estimated profit / portion',format(r.estimatedProfit)],['Break-even portions / period',be===null?'N/A':be.toLocaleString('en-US')]];
    for(const [label,value] of metrics){const div=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;div.append(dt,dd);$('results').append(div);}
    for(const line of r.lines){const row=$('detail').insertRow();for(const value of [line.name,`${line.purchaseQuantity.toLocaleString('en-US',{maximumFractionDigits:4})} ${line.unit}`,format(line.cost)])row.insertCell().textContent=value;}
  }catch(err){$('error').textContent=err.message;}
}
$('calculator').addEventListener('submit',event=>{event.preventDefault();calculate();});
$('calculator').addEventListener('input',clear);
$('add').addEventListener('click',()=>{addRow();clear();});
addRow(['Tomatoes','kg',2,10,80]);addRow(['Oil','L',1,6,100]);calculate();
