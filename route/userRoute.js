var express = require('express');
var router = express.Router();

const UserController = require("../controller/userController");

// GET /api/users
router.get('/api/users', UserController.getUser);

// GET /api/users/:uuid
router.get('/api/users/:uuid', UserController.getUserById);

// POST /api/users
router.post('/api/users', UserController.saveUser);

// PUT /api/users/:uuid
router.put('/api/users/:uuid', UserController.updateUser);

// DELETE /api/users/:uuid
router.delete('/api/users/:uuid', UserController.deleteUser);

// GET /health
router.get('/health', UserController.health);


module.exports = router;
