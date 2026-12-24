// SPDX-License-Identifier: AGPL-3.0-only
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { Script, createContext } from 'node:vm';
const html = readFileSync(new URL('../downloads/NeoGastronomy_Core_Offline.html',import.meta.url),'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const style = html.match(/<style>([\s\S]*?)<\/style>/)[1];
test('offline bundle contains no external assets and CSP hashes match',()=>{
  assert.doesNotMatch(html,/<script[^>]+src=|<link[^>]+stylesheet/i);
  assert.doesNotMatch(script,/^\s*(?:import|export)\s/m);
  for(const data of [script,style]) assert.ok(html.includes(`sha256-${createHash('sha256').update(data).digest('base64')}`));
  assert.doesNotThrow(()=>new Script(script));
});
// Minimal DOM contract used by the demo. This checks execution and event wiring,
// not native browser constraint validation, accessibility, or rendering.
function fixture(){
 const nodes = new Map();
 const element=(tag='div')=>({tag,children:[],listeners:{},textContent:'',_value:'',set value(v){this._value=String(v)},get value(){return this._value},get rows(){return this.children},
  setAttribute(){},append(...items){for(const item of items){item.parent=this;this.children.push(item)}},replaceChildren(){this.children=[]},
  addEventListener(name,fn){this.listeners[name]=fn},insertRow(){const row=element('tr');this.append(row);return row},insertCell(){const cell=element('td');this.append(cell);return cell},
  querySelectorAll(tag){return this.children.flatMap(x=>[...(x.tag===tag?[x]:[]),...x.querySelectorAll(tag)])},remove(){this.parent.children=this.parent.children.filter(x=>x!==this)}});
 for(const id of ['ingredients','results','detail','error','calculator','add','base','target','labor','other','allocation','price','fixed']) nodes.set(id,element());
 for(const [id,value] of Object.entries({base:4,target:8,labor:2,other:1,allocation:2,price:15,fixed:100}))nodes.get(id).value=value;
 const document={getElementById:id=>assert.ok(nodes.has(id),`Unknown ID ${id}`)||nodes.get(id),createElement:element};
 new Script(script).runInContext(createContext({document}));
 const submit=()=>nodes.get('calculator').listeners.submit({preventDefault(){}});
 const results=()=>Object.fromEntries(nodes.get('results').children.map(d=>d.children.map(x=>x.textContent)));
 return {nodes,submit,results};
}
test('offline UI initializes, scales and handles unavailable selling price',()=>{
 const {nodes,submit,results}=fixture();assert.equal(results()['Batch food cost'],'62.00');assert.equal(results()['Break-even portions / period'],'24');
 nodes.get('target').value=16;submit();assert.equal(results()['Batch food cost'],'124.00');assert.equal(results()['Food / portion'],'7.75');
 nodes.get('price').value=0;submit();assert.equal(results()['Food cost %'],'N/A');assert.equal(results()['Break-even portions / period'],'N/A');
});
test('offline UI adds/removes ingredients, rejects invalid yield and clears stale estimates',()=>{
 const {nodes,submit,results}=fixture();nodes.get('add').listeners.click();assert.equal(nodes.get('ingredients').rows.length,3);assert.deepEqual(results(),{});
 const row=nodes.get('ingredients').rows[2];row.querySelectorAll('button')[0].listeners.click();assert.equal(nodes.get('ingredients').rows.length,2);submit();assert.equal(results()['Batch food cost'],'62.00');
 nodes.get('ingredients').rows[0].querySelectorAll('input')[4].value=0;submit();assert.match(nodes.get('error').textContent,/Yield/);assert.deepEqual(results(),{});
});
