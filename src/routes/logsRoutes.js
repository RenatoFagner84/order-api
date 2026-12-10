
const express = require("express");

const logs = require("../controllers/logs");

const router = express.Router();

// Listar logs
router.get("/logs", async (req, res, next) => {
    try {
        await logs.logsListar(req, res);
    } catch (erro) {
        next(erro);
    }
});

// Consultar um log pelo ID
router.get("/logs/ler/:id", async (req, res, next) => {
    try {
        await logs.logsLer(req, res);
    } catch (erro) {
        next(erro);
    }
});

// Inserir log
router.post("/logs/inserir", async (req, res, next) => {
    try {
        await logs.logsInserir(req, res);
    } catch (erro) {
        next(erro);
    }
});

module.exports = router;
