
require("dotenv").config();

const { URL } = require("url");
const { spawnSync } = require("child_process");
const path = require("path");

const connection = new URL(
  process.env.NEON_RESTORE_DATABASE_URL || process.env.NEON_DATABASE_URL
);

const pgRestore = "C:\\Program Files\\PostgreSQL\\19\\bin\\pg_restore.exe";
const backup = path.join(
  process.env.USERPROFILE,
  "Documents",
  "BackupNeon",
  "portifolio_atual.dump"
);

const result = spawnSync(
  pgRestore,
  [
    "--host=" + connection.hostname,
    "--port=" + (connection.port || "5432"),
    "--username=" + decodeURIComponent(connection.username),
    "--dbname=" + decodeURIComponent(connection.pathname.slice(1)),
    "--clean",
    "--if-exists",
    "--no-owner",
    "--no-acl",
    "--exit-on-error",
    "--single-transaction",
    "--verbose",
    backup
  ],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      PGPASSWORD: decodeURIComponent(connection.password),
      PGSSLMODE: "require"
    }
  }
);

if (result.error) {
  console.error("Erro ao iniciar a restauração:", result.error.message);
  process.exit(1);
}

if (result.status !== 0) {
  console.error("A restauração não foi concluída. Verifique as mensagens acima.");
  process.exit(result.status || 1);
}

console.log("Restauração concluída com sucesso!");
