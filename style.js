"use strict";
const $ = id => document.getElementById(id);
const node = (tag, text, cls) => {const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
async function init(){
 const response=await fetch('data/universe.json');if(!response.ok)throw new Error('Roster data unavailable');const d=await response.json();const page=document.body.dataset.page;
 document.querySelectorAll('[data-count]').forEach(e=>e.textContent=d.superstars.filter(s=>s.brand===e.dataset.count).length);
 if($('total'))$('total').textContent=d.superstars.length;if($('draft'))$('draft').textContent=d.draftStatus;
 const titles=$('titles');if(titles){const list=d.championships.filter(t=>page==='home'||t.brand.toLowerCase()===page||(t.brand==='Shared'&&page!=='nxt'));for(const t of list){const card=node('article',undefined,'tile');card.append(node('small',t.brand),node('h3',t.name),node('p',t.champion||'Champion not recorded'));titles.append(card);}if(!list.length)titles.append(node('p','NXT championship details not recorded.','muted'));}
 if($('roster')){const all=d.superstars.filter(s=>s.brand===page);const render=()=>{const q=$('search').value.trim().toLowerCase();const filtered=all.filter(s=>s.name.toLowerCase().includes(q)).sort((a,b)=>($('sort').value==='legacy'?b.legacy-a.legacy:0)||a.name.localeCompare(b.name));$('roster').replaceChildren();for(const s of filtered){const row=node('tr');row.append(node('td',s.name),node('td',String(s.legacy)));$('roster').append(row);}$('results').textContent=`Showing ${filtered.length} of ${all.length} superstars`;};$('search').addEventListener('input',render);$('sort').addEventListener('change',render);render();}
 if($('leaders')){const ranked=d.superstars.filter(s=>s.legacy>0).sort((a,b)=>b.legacy-a.legacy||a.name.localeCompare(b.name));$('legacy-note').textContent=ranked.length?'Top 10 by recorded legacy points.':'All superstars begin at zero legacy. No points recorded yet.';for(const s of ranked.slice(0,10))$('leaders').append(node('p',`${s.name} · ${s.brand.toUpperCase()} · ${s.legacy}`));}
}
init().catch(e=>{const el=$('error');el.hidden=false;el.textContent='Unable to load universe data. Check that data/universe.json is uploaded and view the site through GitHub Pages or a local web server.';console.error(e);});
