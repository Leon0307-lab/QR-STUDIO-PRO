const valueEl=document.querySelector("#barcodeText"), typeEl=document.querySelector("#barcodeType"), svg=document.querySelector("#barcodePreview");
document.querySelector("#makeBarcode").addEventListener("click",()=>{
 const value=valueEl.value.trim();if(!value){alert("Bitte eine Nummer oder einen Text eingeben.");return}
 try{JsBarcode(svg,value,{format:typeEl.value,lineColor:"#111",background:"#fff",displayValue:true,margin:12});addArchiveItem({type:"Barcode",number:nextArchiveNumber("BC"),content:value,format:typeEl.value})}
 catch(e){alert("Dieser Inhalt passt nicht zum gewählten Barcode-Format. Bitte Eingabe prüfen.")}
});
document.querySelector("#saveBarcode").addEventListener("click",()=>{
 const xml=new XMLSerializer().serializeToString(svg);const blob=new Blob([xml],{type:"image/svg+xml"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="barcode.svg";a.click();URL.revokeObjectURL(a.href);
});
