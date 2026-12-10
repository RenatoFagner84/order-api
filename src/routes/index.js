
const usersRoutes = require("./usersRoutes");
const produtosRoutes = require("./produtosRoutes");
const pedidosRoutes = require("./pedidosRoutes");
const cartRoutes = require("./cartRoutes");
const caixaRoutes = require("./caixaRoutes");
const enderecosRoutes = require("./enderecosRoutes");
const rolesRoutes = require("./rolesRoutes");
const logsRoutes = require("./logsRoutes");

const rotas = {
    usersRoutes,
    produtosRoutes,
    pedidosRoutes,
    cartRoutes,
    caixaRoutes,
    enderecosRoutes,
    rolesRoutes,
    logsRoutes
};

for (const [nome, rota] of Object.entries(rotas)) {
    if (typeof rota !== "function") {
        throw new TypeError(
            `A rota ${nome} não exportou um middleware válido. Verifique o arquivo correspondente em src/routes.`
        );
    }
}

module.exports = rotas;
