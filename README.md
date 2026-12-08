## Table des Matières

- [Introduction](#introduction)
- [Objectifs](#objectifs)
- [Fonctionnalités](#fonctionnalités)
- [Architecture technique du projet](#architecture-technique-du-projet)
- [Prérequis](#prérequis)
- [Partie Backend](#partie-backend)
  - [Choix de l'API](#choix-de-lapi)
  - [Structure de db.json](#structure-de-dbjson)
  - [Routes de l'API](#routes-de-lapi)
- [Partie Front-end (React)](#partie-front-end-react)
  - [Mise en place du projet React](#mise-en-place-du-projet-react)
  - [Gestion d'état global](#gestion-détat-global)
  - [Authentification](#authentification)
    - [Inscription](#inscription)
    - [Connexion](#connexion)
    - [Protection des pages](#protection-des-pages)
  - [Publier un post (texte + image)](#publier-un-post-texte--image)
  - [Aimer un post](#aimer-un-post)
  - [Commenter un post](#commenter-un-post)
- [Lancement du projet](#lancement-du-projet)
- [Test de l'application](#test-de-lapplication)
- [Conclusion](#conclusion)
---
## introduction
Ce projet est une application web de réseau social simplifiée, développée avec React.
Elle permet à un utilisateur de s'inscrire, de se connecter, de publier des posts
(texte + image), puis d'aimer et de commenter les publications.

L'objectif est de mettre en pratique deux concepts clés : l'authentification
des utilisateurs et la gestion d'état global (Context API ou Redux).
### Objectifs 
- Développer une application de réseau social simplifiée avec React.
- Mettre en place un système d'authentification (inscription / connexion).
- Gérer l'état global de l'application avec Context API (ou Redux).
- Consommer une API (mock API avec json-server ou Firebase).
### Fonctionnalités
- Inscription et connexion d'un utilisateur.
- Protection des pages accessibles uniquement après connexion.
- Publication d'un post (texte + image).
- Affichage de la liste des posts.
- Aimer un post.
- Commenter un post.
## Architecture technique du projet

![Architecture technique](image/archi.png)

## Prérequis

Avant de lancer le projet, il faut installer :

- **Node.js** (version 16 ou plus) et **npm**
- **Git**
- **Visual Studio Code** (ou un autre éditeur de code)
- Un navigateur web (Chrome, Edge, Firefox)

Pour vérifier l'installation :

    node -v
    npm -v
    git --version
    ## Partie Backend

Le backend est une API simulée avec **json-server**. Il expose les données du fichier `db.json` sous forme de routes REST, sans écrire de code serveur.

### Choix de l'API

J'ai choisi **json-server** (mock API) car il est rapide à mettre en place et suffit pour gérer les utilisateurs et les posts. Il permet de simuler un vrai backend avec les opérations GET, POST, PATCH et DELETE.

Lancement de l'API (depuis la racine du projet) :

    npx json-server@0.17.4 --watch db.json --port 5000

L'API est alors disponible sur `http://localhost:5000`.

### Structure de db.json

Le fichier contient deux collections : `users` et `posts`.

    {
      "users": [
        {
          "id": 1,
          "nom": "Hiba",
          "email": "hiba@email.com",
          "password": "123456"
        }
      ],
      "posts": [
        {
          "id": 1,
          "userId": 1,
          "auteur": "Hiba",
          "texte": "Mon premier post",
          "image": "https://exemple.com/photo.jpg",
          "likes": [1],
          "commentaires": [
            { "id": 1, "userId": 1, "texte": "Super !" }
          ]
        }
      ]
    }

- `likes` : tableau des identifiants des utilisateurs qui ont aimé le post.
- `commentaires` : tableau des commentaires du post.

### Routes de l'API

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/users` | Liste des utilisateurs |
| POST | `/users` | Inscription d'un utilisateur |
| GET | `/users?email=...&password=...` | Connexion (recherche de l'utilisateur) |
| GET | `/posts` | Liste des posts |
| POST | `/posts` | Publier un post |
| PATCH | `/posts/:id` | Aimer ou commenter un post |
### Mise en place du projet React

Le front-end a été créé avec **Create React App** dans le dossier `front` :

    npx create-react-app front
    cd front
    npm install react-router-dom@6 axios
![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![React Router](https://img.shields.io/badge/React_Router-CA4245?logo=reactrouter&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?logo=axios&logoColor=white)
![json-server](https://img.shields.io/badge/json--server-0.17.4-orange)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white)

**Technologies utilisées :**

- React (react-dom)
- react-router-dom (navigation entre les pages)
- axios (requêtes HTTP vers l'API)
- json-server (API simulée)

**Structure du projet :**

    mini_app/
    ├── db.json
    ├── README.md
    ├── image/
    └── front/
        └── src/
            ├── App.js
            ├── Home.js
            ├── Login.js
            └── Register.js

Les routes sont définies dans `App.js` avec `react-router-dom` :

| Route | Page |
|-------|------|
| `/` | Home |
| `/login` | Login |
| `/register` | Register |

Lancement du front-end :

    cd front
    npm start

#### Inscription

La page `Register` permet de créer un compte avec trois champs : **nom**, **email** et **mot de passe**.

Fonctionnement :

1. Vérification que tous les champs sont remplis.
2. Vérification que l'email n'est pas déjà utilisé (`GET /users?email=...`).
3. Envoi du nouvel utilisateur à l'API (`POST /users`) avec axios.
4. Redirection vers la page `/login` après l'inscription.

En cas d'erreur (champ vide ou email déjà utilisé), un message rouge s'affiche sous le formulaire.
### Gestion d'état global

L'état global de l'application est géré avec **Context API** et **useReducer**. Deux contextes sont utilisés, chacun enveloppe `<App />` dans `index.js` :

    <AuthProvider>
      <PostsProvider>
        <App />
      </PostsProvider>
    </AuthProvider>

**AuthContext** : stocke l'utilisateur connecté.

| Élément | Rôle |
|---------|------|
| `user` | Utilisateur connecté (ou `null`) |
| `login(user)` | Enregistre l'utilisateur dans l'état et dans `localStorage` |
| `logout()` | Supprime l'utilisateur de l'état et de `localStorage` |

**PostsContext** : stocke la liste des posts avec `useReducer`.

| Action | Rôle |
|--------|------|
| `SET_POSTS` | Remplace la liste par les posts chargés depuis l'API |
| `ADD_POST` | Ajoute un nouveau post au début de la liste |
| `UPDATE_POST` | Met à jour un post existant (après un like ou un commentaire) |

Les composants accèdent à l'état avec les hooks `useAuth()` et `usePosts()`, sans passer de props de composant en composant.
### Publier un post (texte + image)

Le composant `PostForm` permet de publier un post avec un **texte** et une **image** (URL, optionnelle).

Fonctionnement :

1. L'utilisateur écrit son texte et colle l'URL d'une image.
2. Au clic sur **Publier**, le post est envoyé à l'API avec axios (`POST /posts`).
3. Le post est ajouté à l'état global (`ADD_POST`) : il apparaît en haut de la liste sans recharger la page.

Structure d'un post enregistré dans `db.json` :

    {
      "id": 1,
      "userId": 1,
      "auteur": "Hiba",
      "texte": "Mon premier post",
      "image": "https://exemple.com/photo.jpg",
      "likes": [],
      "commentaires": []
    }

**Affichage :** la page `Home` charge les posts au démarrage (`GET /posts`) et les affiche sous forme de cartes : nom de l'auteur, image, puis texte.
#### Connexion

La page `Login` demande l'**email** et le **mot de passe**. Le front-end interroge l'API (`GET /users?email=...&password=...`) :

- si aucun utilisateur ne correspond, un message d'erreur rouge s'affiche ;
- sinon, l'utilisateur est enregistré dans `AuthContext` puis redirigé vers `Home`.

#### Protection des pages

Le composant `PrivateRoute` protège la page `Home` : si aucun utilisateur n'est connecté, il redirige automatiquement vers `/login`. L'utilisateur reste connecté après un rechargement grâce à `localStorage`.
### Aimer un post

Chaque post affiche un bouton cœur avec le nombre de « j'aime ». Les identifiants des utilisateurs qui ont aimé un post sont stockés dans le tableau `likes` du post.

Fonctionnement (fonction `toggleLike` dans `PostsContext`) :

1. Si l'utilisateur connecté n'a pas encore aimé le post, son identifiant est ajouté à `likes` (🤍 devient ❤️).
2. S'il a déjà aimé le post, son identifiant est retiré (le like est annulé).
3. Le tableau mis à jour est envoyé à l'API (`PATCH /posts/:id`), puis l'état global est mis à jour (`UPDATE_POST`).

Un utilisateur ne peut donc aimer un post qu'une seule fois.
### Commenter un post

Sous chaque post, un champ permet d'ajouter un commentaire. Les commentaires sont stockés dans le tableau `commentaires` du post.

Structure d'un commentaire :

    {
      "id": 1733000000000,
      "userId": 1,
      "auteur": "Hiba",
      "texte": "Super photo !"
    }

Fonctionnement (fonction `addComment` dans `PostsContext`) :

1. L'utilisateur écrit son commentaire et clique sur **Publier**.
2. Le commentaire est ajouté au tableau `commentaires` du post et envoyé à l'API (`PATCH /posts/:id`).
3. L'état global est mis à jour (`UPDATE_POST`) : le commentaire s'affiche sous le post sans recharger la page.

Les composants `PostItem` (affichage d'un post, likes, commentaires) et `PostForm` (publication) se chargent de l'interface.
## Lancement du projet

Il faut ouvrir deux terminaux.

**Terminal 1 : API (depuis la racine du projet)**

    npx json-server@0.17.4 --watch db.json --port 5000

**Terminal 2 : Front-end**

    cd front
    npm install
    npm start

L'application est disponible sur `http://localhost:3000`.
## Test de l'application

Scénario de test :

1. Ouvrir `/register` et créer un compte.
2. Se connecter sur `/login` avec ce compte.
3. Publier un post (texte + URL d'image).
4. Aimer le post, puis annuler le like.
5. Ajouter un commentaire.
6. Recharger la page : les posts, likes et commentaires sont conservés.
7. Se déconnecter : l'accès à la page d'accueil redirige vers `/login`.
## Conclusion

Ce projet m'a permis de mettre en pratique l'authentification (inscription, connexion, routes protégées) et la gestion d'état global avec Context API et useReducer, en consommant une API simulée avec json-server.

**Améliorations possibles :**

- Upload d'images au lieu d'une URL ;
- Hachage des mots de passe et vraie authentification (JWT, Firebase) ;
- Suppression et modification des posts ;
- Page de profil utilisateur.