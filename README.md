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