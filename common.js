const STORE_KEY = "qrStudioPro_v1";
function loadData(){try{return JSON.parse(localStorage.getItem(STORE_KEY))||{items:[],nextNumber:1}}catch{return {items:[],nextNumber:1}}}
function saveData(data){localStorage.setItem(STORE_KEY,JSON.stringify(data))}
function addArchiveItem(item){const data=loadData();data.items.unshift({...item,id:item.id||crypto.randomUUID(),createdAt:new Date().toISOString()});saveData(data);return data.items[0]}
function nextArchiveNumber(prefix="QR"){const data=loadData();const n=String(data.nextNumber++).padStart(6,"0");saveData(data);return `${prefix}-${new Date().getFullYear()}-${n}`}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
