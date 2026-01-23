# Projet Documentation Protocolaire - User Management API

[![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat&logo=nestjs&logoColor=white)](https://nestjs.com/)
[![MariaDB](https://img.shields.io/badge/MariaDB-003545?style=flat&logo=mariadb&logoColor=white)](https://mariadb.org/)
[![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=flat&logo=swagger&logoColor=black)](https://swagger.io/)

## Description

Développement d'une API CRUD complète pour la gestion des utilisateurs, reliée à une base de données MariaDB. L'API est entièrement documentée avec Swagger afin que toute l'équipe puisse tester et exploiter facilement les endpoints.

### Fonctionnalités

- ✅ Opérations CRUD complètes (Create, Read, Update, Delete)
- 🔐 Gestion sécurisée des mots de passe (hachage)
- 📖 Documentation interactive avec Swagger UI
- 🗄️ Persistance des données avec MariaDB
- 🚀 API RESTful respectant les standards

---

## Prérequis

Avant de commencer, assurez-vous d'avoir installé les éléments suivants :

| Logiciel | Version | Installation |
|----------|---------|--------------|
| **Node.js** | 18.x ou supérieur | [nodejs.org](https://nodejs.org/) |
| **npm** | 9.x ou supérieur | Inclus avec Node.js |
| **NestJS CLI** | Dernière version | `npm install -g @nestjs/cli` |
| **MariaDB/MySQL** | 10.6 ou supérieur | [mariadb.com/docs](https://mariadb.com/docs) |

### Outils recommandés

- **Postman** - Pour tester l'API : [postman.com/downloads](https://www.postman.com/downloads)
- **Swagger UI** - Inclus dans le projet pour la documentation

---

## Installation

### 1. Cloner le projet

```bash
git clone git@rendu-git.etna-alternance.net:module-10138/activity-54462/group-1068372.git
cd group-1068372
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Installer MariaDB (si nécessaire)

Si MariaDB n'est pas encore installé sur votre système, consultez la documentation officielle :  
👉 [https://mariadb.com/docs](https://mariadb.com/docs)

**Vérifier l'installation :**
```bash
mariadb --version
```

### 4. Créer la base de données

#### Option A : Avec le script SQL fourni

```bash
mysql -u root -p < DDB.sql
```

#### Option B : Manuellement

```sql
-- Se connecter à MariaDB
mysql -u root -p

-- Créer la base de données
CREATE DATABASE user_management;

-- Créer un utilisateur dédié (recommandé)
CREATE USER 'your_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON user_management.* TO 'your_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### 5. Installer NestJS CLI (si nécessaire)

```bash
npm install -g @nestjs/cli
```

### 6. Créer un nouveau projet NestJS (si nécessaire)

⚠️ **Note** : Cette étape n'est nécessaire que si vous partez de zéro.

```bash
nest new user-management-api
cd user-management-api
```

Vous pouvez remplacer `user-management-api` par le nom de votre choix.

### 7. Configurer le fichier .env

#### 7.1 Dupliquer le fichier d'exemple

```bash
cp .env.example .env
```

#### 7.2 Éditer le fichier .env

Ouvrez le fichier `.env` et configurez les paramètres suivants :

```env
# Configuration de la base de données
DB_TYPE=mariadb
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_user
DB_PASSWORD=your_password
DB_NAME=your_database_name

# Configuration du serveur
PORT=3000
NODE_ENV=development
```

**Remplacez les valeurs suivantes :**
- `your_user` → Votre nom d'utilisateur MariaDB
- `your_password` → Votre mot de passe MariaDB
- `your_database_name` → Le nom de votre base de données

⚠️ **Important** : Ne commitez jamais le fichier `.env` dans votre dépôt Git.

### 8. Installer Swagger pour la documentation

```bash
npm install @nestjs/swagger swagger-ui-express
```

### 9. Installer Postman (optionnel)

Si vous souhaitez tester l'API avec Postman, téléchargez-le depuis :  
👉 [https://www.postman.com/downloads](https://www.postman.com/downloads)

**Utilité de Postman :**
- Tester les endpoints de l'API
- Envoyer des requêtes GET/POST/PATCH/DELETE
- Vérifier les réponses JSON
- Sauvegarder des collections de requêtes

---

## Lancement du projet

### Démarrer le serveur en mode développement

Assurez-vous d'être dans le dossier du projet et que le fichier `.env` est correctement configuré.

```bash
npm run start:dev
```

✅ **Le serveur démarre avec hot-reload** : toute modification du code sera automatiquement rechargée.

### Accès à l'API

Une fois le serveur lancé, l'API est accessible à l'adresse suivante :

🔗 **http://localhost:3000/api**

### Modes de lancement disponibles

| Commande | Mode | Description |
|----------|------|-------------|
| `npm run start:dev` | Développement | Hot-reload activé, idéal pour le développement |
| `npm run start` | Standard | Lancement simple sans hot-reload |
| `npm run start:prod` | Production | Version optimisée pour la production |
| `npm run start:debug` | Debug | Mode debug avec logs détaillés |

---

## Documentation et test de l'API avec Swagger

L'API est entièrement documentée avec **Swagger**, ce qui permet de visualiser tous les endpoints, tester les requêtes et consulter les réponses directement depuis le navigateur.

### Accéder à l'interface Swagger

1. **Démarrer le projet en mode développement :**
   ```bash
   npm run start:dev
   ```

2. **Ouvrir Swagger dans votre navigateur :**  
   🔗 **http://localhost:3000/api**

### Fonctionnalités de Swagger UI

Depuis l'interface Swagger, vous pouvez :

#### ✅ Visualiser tous les endpoints

```
GET    /users          Récupérer tous les utilisateurs
GET    /users/:id      Récupérer un utilisateur par ID
POST   /users          Créer un nouvel utilisateur
PATCH  /users/:id      Modifier un utilisateur existant
DELETE /users/:id      Supprimer un utilisateur
```

#### ✅ Tester les endpoints en temps réel

1. Cliquer sur un endpoint pour le déployer
2. Cliquer sur **"Try it out"**
3. Remplir les paramètres requis
4. Cliquer sur **"Execute"**
5. Visualiser la réponse avec le code HTTP

#### ✅ Voir les paramètres d'entrée

Pour chaque route, Swagger affiche :
- Les paramètres requis et optionnels
- Le type de données attendu
- Les validations appliquées
- Des exemples de valeurs

#### ✅ Consulter les réponses

Swagger montre pour chaque endpoint :
- Les codes HTTP possibles (200, 201, 400, 404, etc.)
- Le format de la réponse JSON
- Les messages d'erreur associés

#### ✅ Copier les requêtes cURL

Chaque requête peut être exportée au format cURL pour être exécutée dans le terminal ou dans un autre outil.

**Exemple de requête cURL :**
```bash
curl -X POST "http://localhost:3000/users" \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Jean",
    "lastName": "Dupont",
    "email": "jean.dupont@example.com",
    "password": "SecurePassword123!",
    "age": 28
  }'
```

#### ✅ Voir les schémas JSON

Swagger fournit un exemple de body JSON pour chaque endpoint POST/PATCH et montre le schéma de la réponse avec tous les champs retournés par l'API.

**Exemple de création d'utilisateur (POST /users) :**

**Corps de la requête :**
```json
{
  "firstName": "Jean",
  "lastName": "Dupont",
  "email": "jean.dupont@example.com",
  "password": "SecurePassword123!",
  "age": 28,
  "role": "user"
}
```

**Réponse attendue (201 Created) :**
```json
{
  "id": 1,
  "firstName": "Jean",
  "lastName": "Dupont",
  "email": "jean.dupont@example.com",
  "age": 28,
  "role": "user",
  "createdAt": "2026-01-23T10:30:00.000Z",
  "updatedAt": "2026-01-23T10:30:00.000Z"
}
```

⚠️ **Note importante** : Le champ `password` n'est jamais retourné dans les réponses pour des raisons de sécurité.

---

## Test avec Postman

### Configuration rapide

1. **Ouvrir Postman**
2. **Créer une nouvelle collection** : `User Management API`
3. **Configurer l'URL de base** : `http://localhost:3000`

### Exemples de requêtes

#### GET - Récupérer tous les utilisateurs

```http
GET http://localhost:3000/users
```

**Réponse attendue :** `200 OK`

#### GET - Récupérer un utilisateur par ID

```http
GET http://localhost:3000/users/1
```

**Réponse attendue :** `200 OK` ou `404 Not Found`

#### POST - Créer un utilisateur

```http
POST http://localhost:3000/users
Content-Type: application/json

{
  "firstName": "Marie",
  "lastName": "Martin",
  "email": "marie.martin@example.com",
  "password": "SecurePass456!",
  "age": 32,
  "role": "user"
}
```

**Réponse attendue :** `201 Created`

#### PATCH - Modifier un utilisateur

```http
PATCH http://localhost:3000/users/1
Content-Type: application/json

{
  "age": 29,
  "role": "admin"
}
```

**Réponse attendue :** `200 OK`

#### DELETE - Supprimer un utilisateur

```http
DELETE http://localhost:3000/users/1
```

**Réponse attendue :** `200 OK` ou `204 No Content`

---

## Codes de réponse HTTP

| Code | Signification | Description |
|------|---------------|-------------|
| `200` | OK | Requête réussie (GET, PATCH, DELETE) |
| `201` | Created | Ressource créée avec succès (POST) |
| `400` | Bad Request | Données manquantes ou format incorrect |
| `404` | Not Found | Ressource non trouvée (utilisateur inexistant) |
| `409` | Conflict | Conflit (email déjà utilisé) |
| `500` | Internal Server Error | Erreur serveur |

---

## Notes importantes

### Avant de tester l'API

- ✅ Assurez-vous que **MariaDB est en fonctionnement**
  ```bash
  # Vérifier le statut
  sudo systemctl status mariadb
  
  # Démarrer si nécessaire
  sudo systemctl start mariadb
  ```

- ✅ Vérifiez que l'utilisateur a **les droits nécessaires** sur la base de données

- ✅ Vérifiez que le fichier `.env` est **correctement configuré**

### Pour tester POST/PATCH

- 📝 Utilisez le **schéma JSON fourni par Swagger** pour éviter les erreurs 400
- ✅ Respectez le **format des données** (email valide, types corrects)
- 🔐 Les **mots de passe** doivent respecter les règles de sécurité définies

### Sécurité

- 🔐 Tous les **mots de passe des utilisateurs sont hachés**
- ❌ Les mots de passe ne sont **jamais retournés** dans les réponses
- 🛡️ Utilisez des **mots de passe forts** pour la base de données
- ⚠️ Ne commitez **jamais le fichier `.env`** dans Git

---

## Dépannage

### Problème : MariaDB ne démarre pas

**Solution :**
```bash
sudo systemctl status mariadb
sudo systemctl start mariadb
```

### Problème : Erreur de connexion à la base de données

**Vérifications :**
- Les credentials dans `.env` sont corrects
- MariaDB est bien démarré
- Le port est correct (3306 par défaut, parfois 3307)

### Problème : Erreur 400 Bad Request

**Causes possibles :**
- Champs requis manquants
- Format d'email invalide
- Type de données incorrect

**Solution :**  
Consultez Swagger pour voir le schéma exact requis.

### Problème : Port 3000 déjà utilisé

**Solution :**
```bash
# Trouver le processus utilisant le port
lsof -i :3000

# Ou changer le port dans .env
PORT=3001
```

---

## Ressources utiles

### Documentation officielle

- [NestJS Documentation](https://docs.nestjs.com/)
- [Swagger Documentation](https://swagger.io/docs/)
- [MariaDB Documentation](https://mariadb.com/kb/en/)
- [TypeORM Documentation](https://typeorm.io/)
