const nomInvalide = document.querySelector("#erreur-nom");
const nomRecette=document.querySelector("#nom-recette")
const typeCuisine = document.querySelector("#cuisine")
const erreurCuisine = document.querySelector("#erreur-cuisine")  
const  erreurDifficulty = document.querySelector("#erreur-difficulty")
const  difficulty = document.querySelector("#difficulty")  
const  prepTimeMinutes = document.querySelector("#prepTimeMinutes")
const  erreurTemps = document.querySelector("#erreur-temps")



function validerFormulaire(){
    let formulaireValide=true;
if(nomRecette.value.length < 3 || nomRecette.value.length > 60){
    nomInvalide.textContent="Veuillez saisir un nom de recette entre 3 et 60 caractères"
    formulaireValide = false;
}else{
    nomInvalide.textContent=""
}

if(typeCuisine.value.trim()===""){
    erreurCuisine.textContent="Veuillez remplir le champ cuisine"
    formulaireValide = false;
}else{
    erreurCuisine.textContent=""
}

if(difficulty.value===""){
  erreurDifficulty.textContent="soisir une difficulté"
  formulaireValide = false;
}else{
    erreurDifficulty.textContent=""
}

if(Number(prepTimeMinutes.value)<1 ||Number(prepTimeMinutes.value)>300){
erreurTemps.textContent="Le temps doit être entre 1 et 300 minutes"
formulaireValide = false;
}else{
    erreurTemps.textContent=""
}
return formulaireValide;
}


export {
    validerFormulaire,
    nomRecette,
    typeCuisine,
    difficulty,
    prepTimeMinutes
};