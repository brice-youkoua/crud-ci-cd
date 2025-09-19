const { createLogger, format, transports } = require("winston");

const logger = createLogger({
    level: "info",
    format: format.combine(
        format.timestamp(),
        format.json()
    ),
    transports: [
        new transports.File({ filename: "/var/logs/crud/app.log" }), // fichier principal
        new transports.Console() // utile en dev
    ],
});

module.exports = logger;
