const list=document.querySelector("#archiveList"), search=document.querySelector("#archiveSearch");
function render(){const q=search.value.toLowerCase(),items=loadData().items.filter(x=>(x.number+" "+x.content+" "+x.type).toLowerCase().includes(q));
 list.innerHTML=items.length?items.map(x=>`<article class="card"><strong>${escapeHtml(x.number||"Ohne Nummer")}</strong><small>${escapeHtml(x.type)} · ${new Date(x.createdAt).toLocaleString("de-DE")}</small><p>${escapeHtml(x.content||"")}</p></article>`).join(""):"<p>Noch keine Einträge gefunden.</p>"}
search.addEventListener("input",render);render();
