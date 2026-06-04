const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Root@123",
    database: "store_rating"
});

db.connect((err) => {
    if (err) {
        console.log("Database Error:", err);
        return;
    }

    console.log("MySQL Connected Successfully");
});

module.exports = db;