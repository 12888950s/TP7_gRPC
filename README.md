# TP7 - Introduction à gRPC avec Node.js

## Informations générales

- **Matière :** SoA et Microservices
- **Année universitaire :** 2025/2026
- **Classe :** 4Info
- **Réalisé par :** Souha Guezguez

---

## Description du projet

Ce projet consiste à mettre en place un service **gRPC** avec **Node.js**.

L'application permet d'envoyer une requête contenant un nom vers un serveur gRPC, puis de recevoir une réponse structurée sous forme de message.

Le projet contient également un **reverse proxy HTTP** développé avec Express.js.  
Ce proxy permet à un client HTTP classique d'appeler indirectement le service gRPC.

---

## Objectifs réalisés

- Création d'un service gRPC avec Node.js.
- Définition du contrat de communication avec Protocol Buffers.
- Création du fichier `hello.proto`.
- Implémentation d'un serveur gRPC.
- Création d'un client gRPC.
- Test du service gRPC avec Postman.
- Création d'un reverse proxy HTTP avec Express.js.
- Test du reverse proxy avec Postman.

---

## Technologies utilisées

- Node.js
- gRPC
- Protocol Buffers
- @grpc/grpc-js
- @grpc/proto-loader
- Express.js
- Postman
- Git / GitHub

---

## Architecture du projet

```text
TP7_GRPC/
│
├── hello.proto
├── server.js
├── client.js
├── proxy.js
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

---

## Rôle des fichiers

### `hello.proto`

Ce fichier définit le contrat gRPC.

Il contient :

- le package `hello` ;
- le service `Greeter` ;
- la méthode `SayHello` ;
- le message de requête `HelloRequest` ;
- le message de réponse `HelloReply`.

### `server.js`

Ce fichier contient l'implémentation du serveur gRPC.

Le serveur écoute sur le port :

```text
50051
```

Il reçoit une requête contenant un nom et retourne un message de salutation.

### `client.js`

Ce fichier représente un client gRPC.

Il se connecte au serveur gRPC sur :

```text
localhost:50051
```

Il appelle la méthode `SayHello` et affiche la réponse du serveur dans le terminal.

### `proxy.js`

Ce fichier contient un reverse proxy HTTP développé avec Express.js.

Le proxy écoute sur le port :

```text
3000
```

Il reçoit une requête HTTP, puis appelle le service gRPC en arrière-plan.

---

## Installation du projet

### 1. Cloner le projet

```bash
git clone https://github.com/12888950s/TP7_gRPC.git
```

### 2. Accéder au dossier du projet

```bash
cd TP7_gRPC
```

### 3. Installer les dépendances

```bash
npm install
```

---

## Exécution du projet

### 1. Lancer le serveur gRPC

Dans un premier terminal :

```bash
node server.js
```

Résultat attendu :

```text
Serveur gRPC démarré sur 0.0.0.0:50051
```

### 2. Lancer le client gRPC

Dans un deuxième terminal :

```bash
node client.js
```

Résultat attendu :

```text
Réponse du serveur : Bonjour, TestUser !
```

### 3. Lancer le reverse proxy HTTP

Dans un autre terminal, en gardant le serveur gRPC actif :

```bash
node proxy.js
```

Résultat attendu :

```text
Reverse proxy démarré sur http://localhost:3000
```

---

## Définition du service gRPC

Le fichier `hello.proto` contient la définition suivante :

```proto
syntax = "proto3";

package hello;

service Greeter {
  rpc SayHello (HelloRequest) returns (HelloReply) {}
}

message HelloRequest {
  string name = 1;
}

message HelloReply {
  string message = 1;
}
```

---

## Test gRPC avec Postman

Pour tester le service gRPC avec Postman :

1. Créer une nouvelle requête gRPC.
2. Utiliser l'hôte suivant :

```text
localhost:50051
```

3. Importer le fichier :

```text
hello.proto
```

4. Sélectionner le service :

```text
Greeter
```

5. Sélectionner la méthode :

```text
SayHello
```

6. Envoyer le message suivant :

```json
{
  "name": "Souha"
}
```

Résultat obtenu :

```json
{
  "message": "Bonjour, Souha !"
}
```

---

## Test du reverse proxy avec Postman

Pour tester le reverse proxy HTTP, utiliser une requête HTTP classique.

### Méthode

```text
POST
```

### URL

```text
http://localhost:3000/hello
```

### Body JSON

```json
{
  "name": "Souha"
}
```

### Résultat attendu

```json
{
  "message": "Bonjour, Souha !"
}
```

---

## Fonctionnement global

Le fonctionnement du projet est le suivant :

```text
Client gRPC ou Postman gRPC
        ↓
Serveur gRPC sur localhost:50051
        ↓
Réponse structurée
```

Avec le reverse proxy :

```text
Postman HTTP
        ↓
Reverse proxy Express sur localhost:3000
        ↓
Serveur gRPC sur localhost:50051
        ↓
Réponse HTTP
```

---

## Tests effectués

Les tests réalisés sont :

- lancement du serveur gRPC ;
- appel du service avec `client.js` ;
- test gRPC avec Postman ;
- lancement du reverse proxy HTTP ;
- test HTTP avec Postman sur la route `/hello`.

---

## Captures de test

### 1. Lancement du serveur gRPC

![Serveur gRPC](screenshots/server-grpc.png)

### 2. Test du client gRPC

![Client gRPC](screenshots/client-grpc.png)

### 3. Test gRPC avec Postman

![Test gRPC Postman](screenshots/postman-grpc.png)

### 4. Lancement du reverse proxy

![Reverse proxy](screenshots/proxy-server.png)

### 5. Test HTTP du reverse proxy avec Postman

![Test HTTP proxy](screenshots/postman-http-proxy.png)



## Auteur

**Souha Guezguez**
