
const listeRecettes = document.getElementById("liste-recettes");
const compteur = document.querySelector("#compteur");
 compteur.className = "bg-orange-600 text-white font-bold text-sm px-4 py-2 rounded-lg";
 

function afficherRecettes(recettes) {
    listeRecettes.innerHTML = "";

    compteur.textContent = `${recettes.length} Recettes`;

        if(recettes.length===0){
            const message =document.createElement("p")
            message.textContent="aucune recette trouvée";
            message.className = "col-span-full text-center text-gray-600 text-lg font-semibold mb-4";
            listeRecettes.appendChild(message)

            const button =document.createElement("button")
            button.textContent="voir tous les recettes";
            button.id = "btn-toutes-recettes";
            button.className = "col-span-full block mx-auto w-fit bg-orange-600 text-white px-5 py-2 rounded-lg hover:bg-orange-700 transition";
            listeRecettes.appendChild(button)
            return;

        }
    recettes.forEach((recette) => {

        const carte = document.createElement("div");
        carte.className = "bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300";

        const imageRecette = document.createElement("img");
        imageRecette.src = recette.image;
        imageRecette.alt = recette.name;
        imageRecette.className = "w-full h-56 object-cover";

        const details = document.createElement("div");
        details.className = "p-5";

        const titreRecette = document.createElement("h3");
        titreRecette.textContent = recette.name;
        titreRecette.className = "text-xl font-bold text-black mb-3";

        const cuisine = document.createElement("p");
        cuisine.textContent = `Cuisine : ${recette.cuisine}`;
        cuisine.className = "text-gray-600 mb-2";

        const difficulty = document.createElement("p");
        difficulty.textContent = `Difficulté : ${recette.difficulty}`;
        difficulty.className = "text-gray-600 mb-2";

        const tempsPreparation = document.createElement("p");
        tempsPreparation.textContent = `Temps de préparation : ${recette.prepTimeMinutes} min`;
        tempsPreparation.className = "text-orange-600 font-semibold";

        
        const butnSuprimer=document.createElement("button")
        butnSuprimer.textContent="Suprimer"
        butnSuprimer.className ="bg-red-600 text-white rounded-lg py-2 px-2 hover:bg-red-600 transition duration-300 border border-red-800 font-semibold mt-3"
        butnSuprimer.dataset.id = recette.id
        butnSuprimer.classList.add("btn-supprimer")
        details.append(titreRecette,cuisine,difficulty,tempsPreparation,butnSuprimer);
      

        carte.append(imageRecette,details);
       

        listeRecettes.appendChild(carte);
    });
}
export { afficherRecettes };
