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
function activerSuppressionTache(){
    const liste = document.getElementById("taskList");
    liste.addEventListener("click",function(event) {
        const elementClique=event.target;
        if(elementClique.tagName==="LI"){
            elemrntClique.remove(); //supprimer la tache cliquée
        }
    });
}
}
