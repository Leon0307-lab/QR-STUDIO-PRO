document.querySelector("#exportBackup").addEventListener("click",()=>{
 const blob=new Blob([JSON.stringify(loadData(),null,2)],{type:"application/json"}),a=document.createElement("a");
 a.href=URL.createObjectURL(blob);a.download="qr-studio-backup.json";a.click();URL.revokeObjectURL(a.href);
});
document.querySelector("#importBackup").addEventListener("click",async()=>{
 const file=document.querySelector("#backupFile").files[0];if(!file){alert("Bitte Backup-Datei auswählen.");return}
 try{const parsed=JSON.parse(await file.text());if(!parsed||!Array.isArray(parsed.items))throw Error("Ungültiges Backup");
 if(!confirm("Vorhandene lokale Daten durch das Backup ersetzen?"))return;saveData(parsed);alert("Backup wurde importiert.");}
 catch(e){alert("Backup konnte nicht gelesen werden: "+e.message)}
});
