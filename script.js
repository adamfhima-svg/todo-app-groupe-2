console.log("To-Do App initialisée.");
function ajouterTache() {
    const input=document.getElementById("taskInput");
    const texte =input.ariaValueMax.trim();

    if(text !=="") {
        const li=document.createElement("li");
        li.textContent=texte;
        DocumentFragment.getElementById("taskList").appendchild(li);
        inputvalue="";
    }
}
