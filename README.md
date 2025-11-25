# Projet documentation protocolaire 
Développer une API CRUD pour gérer des utilisateurs, reliée à une base de données MariaDB, et fournir une documentation claire (Swagger/Postman) ainsi qu’un README expliquant l’installation et l’utilisation afin que toute l’équipe puisse exploiter facilement l’API.

# Prérequis
- MySQL, MariaDB
- NestJS, NodeJS
- Postman, Swagger

# Installation
- cloner le projet:
```bash
git clone git@rendu-git.etna-alternance.net:module-10138/activity-54462/group-1068372.git
```

- Si ce n'est pas le cas, vous pouvez installer npm:
Pour installer npm, consultez https://docs.npmjs.com/cli/v8/commands/npm-install

- Installation de MariaDB: 
Pour installer MariaDB, consultez https://mariadb.com/docs

- Pour créer une table dans MariadB vous pouvez faire la commmande suivante:
```bash 
mysql -u root -p < DDB.sql
```

- Installation de NestJs: 
Pour installer NestJs , consultez https://docs.nestjs.com

- Création d'un nouveau projet NestJS: 
```bash
nest new user-management-api
cd user-management-api
```

- Configuration du fichier .env
Avant de lancer le projet, on créé un fichier .env à la racine du projet. 
Un modèle sera fourni dans .env.example.
Dans un premier temps, il faut dupliquer le fichier .env_example:
```bash
cp .env_example .env
```
Exemple du .env_example:
```env
db_type=mariadb
db_host=localhost
db_port=3000
db_user=your_user
db_password=your_password
db_name=your_database_name
```
Il faut juste que pour le .env vous rentrez vos variables à vous.
Et, le projet est maintenant prêt à être lancé.

- Pour pouvoir documenter notre API, nous allons utiliser swagger, pour l'installer vous pouvez faire la commande suivante:
```bash
npm install @nestjs/swagger swagger-ui-express
```
Son utilisation permet de tester directement les endpoints (GET, POST, PATCH, DELETE) depuis le navigateur. Et, de voir les paramètres, réponses et codes d’erreur.

# Lancement du projet
- Il faut s'assurer qu'on est dans le dosseier du projet NestJS('user-management-api') et que le fichier '.env' soit correctement configuré.

- Pour lancer le projet il faut faire la commande suivante:
```bash 
npm run start:dev
```

- Puis pour lancer l'API on peut utiliser la commande http://localhost:3000/api, puisqu'au préalable on aura installé swagger.