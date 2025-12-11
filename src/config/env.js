const path = require("path");
const dotenv = require("dotenv");

const env = process.env.NODE_ENV || "local";
const envFile = path.resolve(process.cwd(), `.env.${env}`);

dotenv.config({ path: envFile });

module.exports = {
  env,
  port: process.env.PORT || 5000,
  db: {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 5432),
    user: process.env.DB_USER,
    pass: process.env.DB_PASS,
    name: process.env.DB_NAME,
  },
};
