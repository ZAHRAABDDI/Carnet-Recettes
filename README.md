# 🍳 Carnet de Recettes

## 📌 Présentation du projet

Carnet de Recettes est une application web interactive réalisée dans le cadre de ma formation en développement web à YouCode.

Elle permet de consulter, rechercher, ajouter et supprimer des recettes en utilisant l'API REST DummyJSON avec Axios, tout en assurant la validation des formulaires, la gestion du chargement et des erreurs.

## 🎯 Objectifs du projet

- Consommer une API REST avec Axios.
- Utiliser les méthodes HTTP GET, POST et DELETE.
- Manipuler dynamiquement le DOM.
- Valider les données saisies par l'utilisateur.
- Gérer les opérations asynchrones avec async/await.
- Gérer le chargement et les erreurs HTTP.
- Organiser le code en modules JavaScript.
- Utiliser Git et GitHub pour la gestion des versions.

## 🛠️ Technologies utilisées

- HTML5
- Tailwind CSS
- JavaScript Vanilla (ES6+)
- Axios
- DummyJSON API
- Git et GitHub
- GitHub Projects

## ✨ Fonctionnalités

### US-01 — Consulter les recettes

- Affichage initial de 12 recettes.
- Affichage des images, noms, cuisines, difficultés et temps de préparation.
- Mise à jour dynamique du compteur.

### US-02 — Rechercher une recette

- Recherche par mot-clé.
- Affichage dynamique des résultats.
- Message lorsqu'aucune recette n'est trouvée.
- Bouton permettant de revenir à la liste principale.

### US-03 — Ajouter une recette

- Formulaire d'ajout.
- Validation des champs.
- Vérification des doublons dans la liste principale.
- Envoi des données avec une requête POST.
- Affichage immédiat de la nouvelle recette.
- Message de confirmation.
- Réinitialisation du formulaire.

### US-04 — Supprimer une recette

- Bouton Supprimer sur chaque carte.
- Confirmation avant la suppression.
- Envoi d'une requête DELETE avec l'identifiant de la recette.
- Suppression dynamique de la carte après la réponse de l'API.
- Mise à jour du compteur.
- Conservation des résultats de recherche.
- Message de succès temporaire.

### US-05 — Gérer le chargement et les erreurs

- Indicateur de chargement pendant chaque requête.
- Masquage du chargement après succès ou erreur.
- Gestion des erreurs avec try/catch et async/await.
- Messages spécifiques pour les erreurs 404 et 500.
- Gestion du serveur inaccessible et du mode hors-ligne.
- Bouton Réessayer permettant de relancer la dernière requête.

## 📁 Structure du projet

    Carnet-Recettes/
    │
    ├── index.html
    ├── README.md
    │
    ├── js/
    │   ├── api.js
    │   ├── affichage.js
    │   ├── validation.js
    │   └── main.js
    │
    └── screenshots/
        ├── chargement.png
        ├── liste-recettes.png
        ├── aucun-resultat.png
        └── erreur.png

## 📄 Rôle des fichiers

| Fichier | Rôle |
|---|---|
| index.html | Structure de l'interface utilisateur et intégration de Tailwind CSS et Axios. |
| api.js | Configuration de l'instance Axios, centralisation des requêtes HTTP et gestion des erreurs API. |
| affichage.js | Affichage dynamique des recettes, compteur, indicateur de chargement et messages. |
| validation.js | Validation des données du formulaire et affichage des erreurs de saisie. |
| main.js | Gestion des événements, coordination des modules et mise à jour des données. |
| screenshots/ | Captures d'écran de l'application. |
| README.md | Documentation du projet. |

## 🌐 Communication avec l'API

L'application utilise l'API REST DummyJSON.

URL de base : https://dummyjson.com

Une seule instance Axios est utilisée avec un timeout de 5000 ms.

### Tableau des requêtes HTTP

| Méthode | URL | Données envoyées | Réponse attendue |
|---|---|---|---|
| GET | /recipes?limit=12 | limit=12 | Liste de 12 recettes et informations de pagination. |
| GET | /recipes/search?q=motCle | Mot-clé de recherche | Liste des recettes correspondantes. |
| POST | /recipes/add | name, cuisine, difficulty, prepTimeMinutes | Objet de la nouvelle recette avec un identifiant. |
| DELETE | /recipes/{id} | Identifiant de la recette dans l'URL | Objet de la recette avec isDeleted et deletedOn. |

Toutes les requêtes sont effectuées avec Axios, sans utilisation de fetch.

## 📝 Validation du formulaire

| Champ | Règle de validation |
|---|---|
| Nom de la recette | Entre 3 et 60 caractères. |
| Cuisine | Champ non vide. |
| Difficulté | Une difficulté doit être sélectionnée. |
| Temps de préparation | Entre 1 et 300 minutes. |
| Doublon | Vérification du nom dans la liste principale. |

Aucune requête POST ne doit être envoyée lorsque le formulaire est invalide.

## ⚠️ Gestion des erreurs

| Situation | Message utilisateur attendu |
|---|---|
| Requête en cours | Chargement... |
| Erreur 404 | Recette introuvable. |
| Erreur 500 | Erreur du serveur. |
| Serveur inaccessible | Serveur inaccessible. Veuillez vérifier votre connexion. |
| Recherche sans résultat | Aucune recette trouvée. |

Le bouton Réessayer permet de relancer la dernière requête ayant échoué.

L'indicateur de chargement est masqué après chaque requête, qu'elle réussisse ou échoue.

## ⚠️ Limites de DummyJSON

DummyJSON est une API de démonstration qui simule les opérations de modification des données.

- Les recettes ajoutées ne sont pas enregistrées définitivement sur le serveur.
- Les recettes supprimées ne sont pas réellement supprimées du serveur.
- Les modifications sont conservées temporairement en mémoire.
- Les recettes supprimées peuvent réapparaître après une nouvelle recherche ou un rafraîchissement.
- Une recette ajoutée temporairement peut ne pas être reconnue par l'API lors d'une suppression.

Ces comportements sont liés au fonctionnement de l'API de démonstration.

## 🧪 Scénarios de test manuels

| ID | Scénario | Résultat attendu |
|---|---|---|
| T01 | Ouvrir l'application avec une connexion lente | Affichage du chargement puis disparition après la réponse. |
| T02 | Charger la page d'accueil | Affichage de 12 recettes avec un compteur correct. |
| T03 | Rechercher Pizza | Affichage des recettes correspondantes. |
| T04 | Rechercher un mot inexistant | Message « Aucune recette trouvée ». |
| T05 | Cliquer sur Voir toutes les recettes | Retour à la liste principale. |
| T06 | Soumettre un formulaire invalide | Messages de validation et aucune requête POST. |
| T07 | Ajouter une recette valide | Nouvelle carte, compteur actualisé et message de succès. |
| T08 | Ajouter une recette déjà existante dans la liste | Message indiquant que la recette existe déjà. |
| T09 | Confirmer une suppression | Requête DELETE et disparition de la carte. |
| T10 | Annuler une suppression | Carte conservée et aucune requête DELETE. |
| T11 | Supprimer une recette depuis une recherche | Mise à jour des résultats et du compteur. |
| T12 | Appeler un identifiant inexistant | Message spécifique à l'erreur 404. |
| T13 | Simuler une réponse HTTP 500 | Message d'erreur du serveur. |
| T14 | Activer le mode Offline dans DevTools | Message indiquant que le serveur est inaccessible. |
| T15 | Rétablir la connexion et cliquer sur Réessayer | Relance de la dernière requête. |
| T16 | Vérifier les requêtes dans Network | Utilisation d'Axios et méthodes HTTP correctes. |

## 📸 Captures d'écran

### 1. Indicateur de chargement

![Chargement](screenshots/chargement.png)

### 2. Liste des recettes

![Liste des recettes](screenshots/liste-recettes.png)

### 3. Recherche sans résultat

![Aucun résultat](screenshots/aucun-resultat.png)

### 4. Gestion des erreurs

![Message d'erreur](screenshots/erreur.png)

## 🚀 Installation et lancement

1. Cloner le dépôt :

       git clone https://github.com/ZAHRAABDDI/Carnet-Recettes.git

2. Ouvrir le dossier Carnet-Recettes dans Visual Studio Code.
3. Ouvrir index.html avec Live Server.
4. Utiliser l'application depuis le navigateur.

Aucune installation de dépendances n'est nécessaire. Tailwind CSS et Axios sont intégrés via CDN.

## 📋 Gestion du projet

Le projet est organisé à l'aide d'un tableau Kanban sur GitHub Projects et d'une branche Git dédiée à chaque fonctionnalité.

- US-01 — Consulter les recettes.
- US-02 — Rechercher une recette.
- US-03 — Ajouter une recette.
- US-04 — Supprimer une recette.
- US-05 — Gérer le chargement et les erreurs.

## 📈 Compétences développées

- Consommation d'une API REST.
- Utilisation d'Axios.
- Programmation asynchrone.
- Manipulation du DOM.
- Gestion des événements.
- Validation des formulaires.
- Gestion des erreurs HTTP.
- Modularisation du code JavaScript.
- Tests manuels avec Chrome DevTools.
- Gestion des versions avec Git et GitHub.

## 🔗 Liens du projet

- Dépôt GitHub : https://github.com/ZAHRAABDDI/Carnet-Recettes
- Démonstration GitHub Pages : https://zahraabddi.github.io/Carnet-Recettes/

## 👩‍💻 Auteur

**Zahra Abddi**

Apprenante en développement web — YouCode Nador.

## 🏁 Conclusion

Ce projet m'a permis de renforcer mes compétences en JavaScript, en consommation d'API REST avec Axios et en gestion des interactions utilisateur.

Il m'a également permis de mettre en pratique la validation des formulaires, la gestion des erreurs, la programmation asynchrone et l'organisation d'un projet web en modules réutilisables.