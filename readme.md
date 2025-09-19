# Projet CRUD Node.js (Express.js) avec Docker Compose

## Description

Ce projet est une application Node.js Express qui interagit avec une base de données MySQL.  
L'application est conteneurisée avec Docker Compose et exposée derrière Nginx.  
PhpMyAdmin est inclus pour la gestion facile de la base de données.

---

## Participants

- ***Brice***
- ***Miriam***
- ***Oriane***

---


## Lancer le projet

pour un premier lancement : ```docker-compose up --build```

pour lancer le projet il suffit executer la commande
```docker-compose up```

L'application sera accéssible en port 80 via Ngnix 

```
GET /api/users # Liste tous les utilisateurs
GET /api/users/{uuid} # Récupère un utilisateur par UUID
POST /api/users # Crée un nouvel utilisateur
PUT /api/users/{uuid} # Met à jour un utilisateur
DELETE /api/users/{uuid} # Supprime un utilisateur
```



