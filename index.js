
const express = require('express');
const mysql = require('mysql2/promise');
const { v4: uuidv4 } = require('uuid');
var indexRouter = require('./route/userRoute');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// TODO :Configuration base de données (À COMPLÉTER)

const dbConfig = {
  host: 'db',
  user: 'devops',
  password: 'devops',
  database: 'crud_app'
};


// Pool de connexions
let pool;

// Initialisation de la base de données
async function initDatabase() {
	try {
		pool = mysql.createPool(dbConfig);
		// Création de la table users si elle n'existe pas
		await pool.execute(`
      CREATE TABLE IF NOT EXISTS users (
        uuid VARCHAR(36) PRIMARY KEY,
        fullname VARCHAR(255) NOT NULL,
        study_level VARCHAR(255) NOT NULL,
        age INT NOT NULL
      )
    `);
		console.log('Base de données initialisée');
	} catch (error) {
		console.error('Erreur initialisation DB:', error);
	}
}


// Validation des données utilisateur (À COMPLÉTER)
function validateUser(userData) {
	// TODO: Valider que fullname, study_level et age sont présents
	// TODO: Valider que age est un nombre
	// TODO: Retourner true si valide, false sinon
	return true;
}

// Routes API

app.use('/', indexRouter);



// Point d'entrée de l'application
app.listen(PORT, async () => {
	await initDatabase();
	console.log(`Serveur démarré sur le port ${PORT}`);
	console.log(`Health check: http://localhost:${PORT}/health`);
	console.log(`API Users: http://localhost:${PORT}/api/users`);
});
