# Porjet Documentation Protocolaire
Développement d’une API CRUD pour gérer des utilisateurs, reliée à une base de données MariaDB. L’API est documentée avec Swagger afin que toute l’équipe puisse tester et exploiter facilement les endpoints.

# Prérequis
- NodeJs ou NestJs et npm
- MariaDB ou MySQL
- Postman ou Swagger (pour tester l'API)

# Installation
1. Clonner le projet: 
```bash
git clone git@rendu-git.etna-alternance.net:module-10138/activity-54462/group-1068372.git
```

2. Installation des dépendances du projet 
```bash
npm install
```

3. Installation de MariaDB (si ce n'est pas déjà fait):
Consultez la documentation officielle : https://mariadb.com/docs

4. Crééer la base de donnée et la table:
```bash
mysql -u root -p < DDB.sql
```

5.Installer NestJS (si nécessaire): 
```bash
npm install -g @nestjs/cli
```

6. Ou installer NodeJS (si nécessaire):
Consultez la page officielle de NOdeJS depuis https://nodejs.org/

7. Créer un nouveau projet NestJS (si nécessaire):
```bash
nest new user-management-api
cd user-management-api
```
Remplacez le nom du projet si vous souhaitez un autre nom.

8. Configurer le fichier .env:
Dupliquez le fichier .env.example:
```bash
cp .env_example .env
```
Exemple de .env: 
```env
DB_TYPE=mariadb
DB_HOST=localhost
DB_PORT=3307
DB_USER=your_user
DB_PASSWORD=your_password
DB_NAME=your_database_name
```
Remplacez your_user, your_password et your_databse_name par vos propres valeurs.

9. Installer Swagger pour la documentation: 
```bash 
npm install @nestjs/swagger swagger-ui-express
```

10. Installer Postman (si nécessaire):
    Télécharger et installer Postman depuis https://www.postman.com/downloads
    Postman permet de tester les endpoints de l’API, envoyer des requêtes GET/POST/PATCH/DELETE et vérifier les réponses JSON.

# Lancement du projet 
1. Assurez-vous d'être dans le dossier du projet (user-management-api) et que le fichier .env est correctement configuré.

2. Lancer le projet en mode développement: 
```bash
npm run start:dev
```

3. L'API est disponible sur:
http://localhost:3000/api

# Documentation et test de l'API Swagger
L’API est documentée avec Swagger, pour visualiser tous les endpoints, tester les requêtes et consulter les réponses directement depuis le navigateur.

1. Assurez-vous que le projet est lancé en mode développement:
```bash
npm run start:dev
```
2. Ouvrir Swagger dans votre navigateur:
http://localhost:3000/api

3. Depuis l'interface Swagger, vous pouvez: 
    Tester tous les endpoints : GET, POST, PATCH, DELETE,
    Voir les paramètres d’entrée pour chaque route,
    Consulter les réponses avec les codes HTTP correspondants (200, 201, 400, 404, etc.),
    Vérifier les erreurs et les messages associés,
    Copier les requêtes cURL pour les exécuter dans le terminal ou un autre outil,
    Swagger fournit également un exemple de body JSON pour chaque endpoint POST/PATCH et montre le schéma de la réponse avec les champs retournés par l’API.

# Notes
- Avant de tester l'API, assurez-vous que MariaDb est en fonctionnement et que l'utilisateur a les droits nécessaires.

- Pour tester POST:PATCH, utilisez le schéma JSON fourni par Swagger pour éviter les erreurs 400.

- Tous les mots de passe des utilisateurs sont hachés et non retournés dans les réponses.