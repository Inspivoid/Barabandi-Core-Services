const { Pool } = require("pg");
const config = require("./env");

const pool = new Pool({
  host: config.db.host,
  user: config.db.user,
  port: config.db.port,
  password: config.db.pass,
  database: config.db.name,
});

pool.on("connect", () => {
  console.log(`📦 PostgreSQL Connected (${config.env})`);
});

pool.on("error", (err) => {
  console.error("Unexpected PG client error", err);
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
};
