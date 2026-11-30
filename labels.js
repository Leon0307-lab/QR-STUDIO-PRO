document.querySelector("#printLabel").addEventListener("click",()=>{
 const title=document.querySelector("#labelTitle").value||"Etikett";
 const body=document.querySelector("#labelBody").value||"";
 document.querySelector("#labelPreview").innerHTML=`<strong>${escapeHtml(title)}</strong><p>${escapeHtml(body)}</p>`;
 window.print();
});
