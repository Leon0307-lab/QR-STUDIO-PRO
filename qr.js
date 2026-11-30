const qrInput=document.querySelector("#qrText"), qrOut=document.querySelector("#qrPreview");
document.querySelector("#makeQr").addEventListener("click",()=>{
 const value=qrInput.value.trim(); if(!value){alert("Bitte Inhalt eingeben.");return}
 qrOut.innerHTML=""; new QRCode(qrOut,{text:value,width:220,height:220,correctLevel:QRCode.CorrectLevel.M});
 addArchiveItem({type:"QR",number:nextArchiveNumber("QR"),content:value});
});
document.querySelector("#saveQr").addEventListener("click",()=>{
 const canvas=qrOut.querySelector("canvas");const img=qrOut.querySelector("img");
 const url=canvas?canvas.toDataURL("image/png"):img?.src;if(!url){alert("Bitte zuerst einen QR-Code erstellen.");return}
 const a=document.createElement("a");a.href=url;a.download="qr-code.png";a.click();
});
