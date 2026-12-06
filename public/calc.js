(function(root){'use strict';
const n=v=>{let x=typeof v==='string'?Number(v.trim().replace(',','.')):Number(v);return Number.isFinite(x)?Math.max(0,x):0};
const round=v=>Math.round((v+Number.EPSILON)*100)/100;
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
const units={m:'metro linear (m)',m2:'área (m²)',un:'unidade',kg:'peso (kg)',barra:'barras inteiras',perimetro:'perímetro (m)'};
const measure=i=>{let q=n(i.qty),l=n(i.length),w=n(i.width),f=1+n(i.waste)/100;switch(i.unit){case'm':return q*l*f;case'm2':return q*l*w*f;case'perimetro':return q*2*(l+w)*f;case'barra':return n(i.bar)>0?Math.ceil(q*l*f/n(i.bar)):0;default:return q*f;}};
const itemTotal=i=>round(measure(i)*n(i.price));
function totals(q){let material=round((q.items||[]).reduce((a,i)=>a+itemTotal(i),0)),labor=round(n(q.labor)),other=round(n(q.other)),cost=round(material+labor+other),markup=round(cost*n(q.markup)/100),discount=round(Math.min(cost+markup,n(q.discount))),total=round(cost+markup-discount);return{material,labor,other,cost,markup,discount,total};}
function parseDimensions(text){let out=[];let re=/(\d+(?:[.,]\d+)?)\s*(mm|cm|m)(?![\w²])/gi;for(const line of String(text||'').split(/\n/)){let hits=[...line.matchAll(re)].map(m=>({value:n(m[1])/(m[2].toLowerCase()==='mm'?1000:m[2].toLowerCase()==='cm'?100:1),raw:m[0]}));if(hits.length)out.push({label:line.trim().slice(0,180),length:hits[0].value,width:hits[1]?.value||0,quantity:1,notes:'Sugestão de texto; confirme a dimensão e a unidade.'});}return out.slice(0,50);}
const api={n,round,uid,units,measure,itemTotal,totals,parseDimensions};if(typeof module!=='undefined')module.exports=api;else root.Calc=api;})(globalThis);
