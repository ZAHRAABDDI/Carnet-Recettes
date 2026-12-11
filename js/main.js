import {
  getRecipes,
  rechercherRecettes,
  postRecipes,
  deleteRecepes,
} from "./api.js";
import { afficherRecettes } from "./affichage.js";
import {
  validerFormulaire,
  nomRecette,
  typeCuisine,
  difficulty,
  prepTimeMinutes,
} from "./validation.js";

let toutesLesRecettes = [];
let recettesAffichees = [];
getRecipes().then((data) => {
  toutesLesRecettes = data.recipes;
  recettesAffichees = toutesLesRecettes;
  afficherRecettes(recettesAffichees);
});
const formRechercher = document.querySelector("#form-recherche");
const inputRechercher = document.querySelector("#recherche");
const listeRecettes = document.querySelector("#liste-recettes");
const btnAjouter = document.querySelector("#btn-afficher-form"); // button (+ ajouter une recette )
const sectionFormulaire = document.querySelector("#section-formulaire");
const formAjout = document.getElementById("form-ajout"); //form d'ajouter la recete
const btnSubmit = document.querySelector("#btn-ajouter"); //button (ajouter la recette (final))

formRechercher.addEventListener("submit", async (event) => {
  event.preventDefault();

  const motCle = inputRechercher.value.trim();
  const data = await rechercherRecettes(motCle);
  recettesAffichees = data.recipes;
  afficherRecettes(recettesAffichees);
});

listeRecettes.addEventListener("click", async (event) => {
  if (event.target.id === "btn-toutes-recettes") {
    recettesAffichees = toutesLesRecettes;
    afficherRecettes(recettesAffichees);
  }
  if (event.target.classList.contains("btn-supprimer")) {
    const confirmation = confirm(
      "voulez-vous vraiment supprimer cette reccete",
    );

    if (confirmation === true) {
      const id = event.target.dataset.id;

      const response = await deleteRecepes(id);
      toutesLesRecettes = toutesLesRecettes.filter((reccete) => {
        return reccete.id != id;
      });

      recettesAffichees = recettesAffichees.filter((reccete) => {
        return reccete.id != id;
      });

      afficherRecettes(recettesAffichees);

      const messageSuprission = document.querySelector("#message-suppression");
      messageSuprission.textContent = "Recette supprimée avec succès !";
      setTimeout(() => {
        messageSuprission.textContent = "";
      }, 3000);
    }
  }
});

btnAjouter.addEventListener("click", () => {
  sectionFormulaire.classList.toggle("hidden");
});

formAjout.addEventListener("submit", async function (event) {
  event.preventDefault();
  if (btnSubmit.disabled === true) return;
  if (validerFormulaire()) {
    const nomExiste = toutesLesRecettes.some(
      (recette) =>
        recette.name.trim().toLowerCase() ===
        nomRecette.value.trim().toLowerCase(),
    );

    // Vérifier si une recette avec le même nom existe déjà
    if (nomExiste) {
      document.querySelector("#message-succes").textContent =
        "Cette recette existe déjà !";
      return;
    }

    const nouvelleRecette = {
      name: nomRecette.value,
      cuisine: typeCuisine.value,
      difficulty: difficulty.value,
      prepTimeMinutes: Number(prepTimeMinutes.value),
    };

    btnSubmit.disabled = true; //blocker le button

    try {
      const recetteAjoutee = await postRecipes(nouvelleRecette);
      toutesLesRecettes.unshift(recetteAjoutee); // unshift() ajoute la nouvelle recette au début du tableau
      recettesAffichees = toutesLesRecettes;
      afficherRecettes(recettesAffichees);

      formAjout.reset(); // Vider tous les champs du formulaire après l'ajout réussi
      document.querySelector("#message-succes").textContent =
        "Recette ajoutée avec succès !";
    } finally {
      btnSubmit.disabled = false;
    }
  } 
});
