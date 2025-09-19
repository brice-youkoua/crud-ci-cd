const mysql = require("mysql2/promise");
const logger = require("../logger");

const dbConfig = {
    host: 'db',
    user: 'devops',
    password: 'devops',
    database: 'crud_app'
};

let pool = mysql.createPool(dbConfig);


module.exports={

    async getUser(req, res, next) {

        try {
            const [rows] = await pool.execute("SELECT * FROM users");

            logger.info({
                message: "Liste des utilisateurs récupérée",
                endpoint: req.originalUrl,
                timestamp: new Date().toISOString()
            });

            return res.status(200).json(rows);

        } catch (error) {
            logger.error({
                message: "Erreur lors de la récupération des utilisateurs",
                endpoint: req.originalUrl,
                error: error.message,
                timestamp: new Date().toISOString()
            });
            return res.status(500).json({ error: "Erreur serveur" });
        }
    },


    async getUserById(req, res, next) {

        try {
            const {uuid} = req.params;
            const [rows] = await pool.execute('SELECT * FROM users WHERE uuid = ?', [uuid]);

            if (rows.length === 0) {
                logger.warn({
                    message: "Utilisateur non trouvé",
                    endpoint: req.originalUrl,
                    uuid,
                    timestamp: new Date().toISOString()
                });
                return res.status(404).json({ error: "Utilisateur non trouvé" });
            }

            logger.info({
                message: "Utilisateur récupéré",
                endpoint: req.originalUrl,
                uuid,
                timestamp: new Date().toISOString()
            });

            return res.status(200).json(rows[0]);
        } catch (error) {
            logger.error({
                message: "Erreur lors de la récupération d’un utilisateur",
                endpoint: req.originalUrl,
                uuid: req.params.uuid,
                error: error.message,
                timestamp: new Date().toISOString()
            });
            return res.status(500).json({ error: "Erreur serveur" });
        }
    },

    async saveUser(req, res, next) {

        try {
            const { fullname, study_level, age } = req.body;

            const validation = validateUser({ fullname, study_level, age });
            if (!validation.valid) {
                logger.warn({
                    message: "Validation échouée lors de la création",
                    endpoint: req.originalUrl,
                    body: req.body,
                    timestamp: new Date().toISOString()
                });
                return res.status(400).json({ error: validation.message });
            }

            const uuid = uuidv4();

            await pool.execute(
                "INSERT INTO users (uuid, fullname, study_level, age) VALUES (?, ?, ?, ?)",
                [uuid, fullname, study_level, age]
            );

            const newUser = { uuid, fullname, study_level, age };

            logger.info({
                message: "Utilisateur créé",
                endpoint: req.originalUrl,
                uuid,
                body: req.body,
                timestamp: new Date().toISOString()
            });

            return res.status(201).json(newUser);
        } catch (error) {
            logger.error({
                message: "Erreur lors de la création d’un utilisateur",
                endpoint: req.originalUrl,
                error: error.message,
                timestamp: new Date().toISOString()
            });
            return res.status(500).json({ error: "Erreur serveur" });
        }
    },


    async updateUser(req, res, next) {

        try {
            const { uuid } = req.params;
            const { fullname, study_level, age } = req.body;

            const validation = validateUser({ fullname, study_level, age });
            if (!validation.valid) {
                logger.warn({
                    message: "Validation échouée lors de la mise à jour",
                    endpoint: req.originalUrl,
                    uuid,
                    body: req.body,
                    timestamp: new Date().toISOString()
                });
                return res.status(400).json({ error: validation.message });
            }

            const [result] = await pool.execute(
                "UPDATE users SET fullname = ?, study_level = ?, age = ? WHERE uuid = ?",
                [fullname, study_level, age, uuid]
            );

            if (result.affectedRows === 0) {
                logger.warn({
                    message: "Utilisateur non trouvé pour mise à jour",
                    endpoint: req.originalUrl,
                    uuid,
                    timestamp: new Date().toISOString()
                });
                return res.status(404).json({ error: "Utilisateur non trouvé" });
            }

            const updatedUser = { uuid, fullname, study_level, age };

            logger.info({
                message: "Utilisateur mis à jour",
                endpoint: req.originalUrl,
                uuid,
                body: req.body,
                timestamp: new Date().toISOString()
            });

            return res.status(200).json(updatedUser);
        } catch (error) {
            logger.error({
                message: "Erreur lors de la mise à jour d’un utilisateur",
                endpoint: req.originalUrl,
                uuid: req.params.uuid,
                error: error.message,
                timestamp: new Date().toISOString()
            });
            return res.status(500).json({ error: "Erreur serveur" });
        }
    },

    async deleteUser(req, res, next) {

        try {
            const { uuid } = req.params;

            const [result] = await pool.execute("DELETE FROM users WHERE uuid = ?", [uuid]);

            if (result.affectedRows === 0) {
                logger.warn({
                    message: "Utilisateur non trouvé pour suppression",
                    endpoint: req.originalUrl,
                    uuid,
                    timestamp: new Date().toISOString()
                });
                return res.status(404).json({ error: "Utilisateur non trouvé" });
            }

            logger.info({
                message: "Utilisateur supprimé",
                endpoint: req.originalUrl,
                uuid,
                timestamp: new Date().toISOString()
            });

            return res.status(200).json({ message: "Utilisateur supprimé avec succès" });
        } catch (error) {
            logger.error({
                message: "Erreur lors de la suppression d’un user",
                endpoint: req.originalUrl,
                uuid: req.params.uuid,
                error: error.message,
                timestamp: new Date().toISOString()
            });
            return res.status(500).json({ error: "Erreur serveur" });
        }
    },

    async health(req, res, next) {
        try {
            await pool.query("SELECT 1");

            logger.info({
                message: "Health check OK",
                endpoint: req.originalUrl,
                timestamp: new Date().toISOString()
            });

            return res.status(200).json({
                status: "OK",
                database: "connected"
            });
        } catch (error) {
            logger.error({
                message: "Erreur health check",
                endpoint: req.originalUrl,
                error: error.message,
                timestamp: new Date().toISOString()
            });

            return res.status(500).json({
                status: "ERROR",
                database: "not connected"
            });
        }
    }





}

