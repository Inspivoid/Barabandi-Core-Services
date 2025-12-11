const db = require("../config/db");

exports.getUsers = async (req, res, next) => {
  try {
    const result = await db.query("SELECT id, name, email FROM users LIMIT 50");
    return res.json(result.rows);
  } catch (err) {
    next(err);
  }
};
