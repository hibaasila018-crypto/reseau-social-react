## Table des Matières

- [Introduction](#introduction)
- [Objectifs ](#objectifs)
- [fonctionnalités](#fonctionnalités)
- [Concepts clés](#concepts-clés)
  - [Authentification](#authentification)
  - [Gestion d'état global](#gestion-détat-global)
- [Technologies utilisées](#technologies-utilisées)
- [Prérequis et installation](#prérequis-et-installation)
- [Structure du projet](#structure-du-projet)
- [Inscription / Connexion](#inscription--connexion)
  - [Choix de l'API](#choix-de-lapi)
  - [Inscription](#inscription)
  - [Connexion](#connexion)
  - [Protection des pages](#protection-des-pages)
- [Publier un post (texte + image)](#publier-un-post-texte--image)
- [Aimer un post](#aimer-un-post)
- [Commenter un post](#commenter-un-post)
- [Lancement du projet](#lancement-du-projet)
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
