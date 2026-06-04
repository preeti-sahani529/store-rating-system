const db = require("../config/db");

const getDashboard = (req, res) => {

  const dashboard = {};

  db.query(
    "SELECT COUNT(*) AS totalUsers FROM users",
    (err, userResult) => {

      if (err) {
        return res.status(500).json(err);
      }

      dashboard.totalUsers =
        userResult[0].totalUsers;

      db.query(
        "SELECT COUNT(*) AS totalStores FROM stores",
        (err, storeResult) => {

          if (err) {
            return res.status(500).json(err);
          }

          dashboard.totalStores =
            storeResult[0].totalStores;

          db.query(
            "SELECT COUNT(*) AS totalRatings FROM ratings",
            (err, ratingResult) => {

              if (err) {
                return res.status(500).json(err);
              }

              dashboard.totalRatings =
                ratingResult[0].totalRatings;

              res.status(200).json(dashboard);

            }
          );

        }
      );

    }
  );
};

const addStore = (req, res) => {

  const {
    name,
    email,
    address,
    owner_id
  } = req.body;

  const sql = `
  INSERT INTO stores
  (name,email,address,owner_id)
  VALUES(?,?,?,?)
  `;

  db.query(
    sql,
    [
      name,
      email,
      address,
      owner_id
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.status(201).json({
        message:
        "Store Added Successfully"
      });

    }
  );
};


const getAllUsers = (req, res) => {

    const {
        name = "",
        email = "",
        address = "",
        role = ""
    } = req.query;

    const sql = `
    SELECT
        id,
        name,
        email,
        address,
        role

    FROM users

    WHERE
        name LIKE ?
        AND email LIKE ?
        AND address LIKE ?
        AND role LIKE ?
    `;

    db.query(
        sql,
        [
            `%${name}%`,
            `%${email}%`,
            `%${address}%`,
            `%${role}%`
        ],
        (err, result) => {

            if(err){
                return res.status(500).json(err);
            }

            res.json(result);
        }
    );
};

const getAllStoresAdmin = (req, res) => {

    const {
        name = "",
        email = "",
        address = ""
    } = req.query;

    const sql = `
    SELECT
        s.id,
        s.name,
        s.email,
        s.address,
        ROUND(AVG(r.rating),1) AS rating

    FROM stores s

    LEFT JOIN ratings r
    ON s.id = r.store_id

    WHERE
        s.name LIKE ?
        AND s.email LIKE ?
        AND s.address LIKE ?

    GROUP BY s.id
    `;

    db.query(
        sql,
        [
            `%${name}%`,
            `%${email}%`,
            `%${address}%`
        ],
        (err, result) => {

            if(err){
                return res.status(500).json(err);
            }

            res.json(result);
        }
    );
};


const getUserById = (req, res) => {

    const { id } = req.params;

    const sql = `
    SELECT
        u.id,
        u.name,
        u.email,
        u.address,
        u.role

    FROM users u

    WHERE u.id = ?
    `;

    db.query(sql, [id], (err, result) => {

        if(err){
            return res.status(500).json(err);
        }

        if(result.length === 0){
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        res.json(result[0]);
    });
};

const bcrypt = require("bcryptjs");

const addUser = async (req, res) => {

    const {
        name,
        email,
        address,
        password,
        role
    } = req.body;

    const checkUser =
    "SELECT * FROM users WHERE email = ?";

    db.query(checkUser, [email], async (err, result) => {

        if(err){
            return res.status(500).json(err);
        }

        if(result.length > 0){
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        const hashedPassword =
        await bcrypt.hash(password, 10);

        const sql = `
        INSERT INTO users
        (name,email,address,password,role)
        VALUES (?,?,?,?,?)
        `;

        db.query(
            sql,
            [
                name,
                email,
                address,
                hashedPassword,
                role
            ],
            (err, result) => {

                if(err){
                    return res.status(500).json(err);
                }

                res.status(201).json({
                    message: "User Added Successfully"
                });

            }
        );

    });

};
module.exports = {
  getDashboard,
  addStore,
  getAllUsers,
  getAllStoresAdmin,
  getUserById,
  addUser
};