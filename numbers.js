const out=document.querySelector("#numberOut");
document.querySelector("#newNumber").addEventListener("click",()=>{out.textContent=nextArchiveNumber(document.querySelector("#prefix").value.trim()||"QR")});
