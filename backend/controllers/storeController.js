const db = require("../config/db");

// const getAllStores = (req, res) => {

//     const sql = `
//     SELECT
//         s.id,
//         s.name,
//         s.email,
//         s.address,
//         ROUND(AVG(r.rating),1) AS averageRating
//     FROM stores s
//     LEFT JOIN ratings r
//         ON s.id = r.store_id
//     GROUP BY s.id
//     `;

//     db.query(sql, (err, result) => {

//         if (err) {
//             return res.status(500).json(err);
//         }

//         res.status(200).json(result);
//     });
// };

const getAllStores = (req, res) => {

    const sort =
        req.query.sort || "name";

    const order =
        req.query.order || "ASC";

    const allowedFields = [
        "name",
        "email",
        "address"
    ];

    const sortField =
        allowedFields.includes(sort)
        ? sort
        : "name";

    const sortOrder =
        order.toUpperCase() === "DESC"
        ? "DESC"
        : "ASC";

    const sql = `
    SELECT
        s.id,
        s.name,
        s.email,
        s.address,
        ROUND(AVG(r.rating),1) AS averageRating

    FROM stores s

    LEFT JOIN ratings r
    ON s.id = r.store_id

    GROUP BY s.id

    ORDER BY s.${sortField}
    ${sortOrder}
    `;

    db.query(sql, (err, result) => {

        if(err){
            return res.status(500).json(err);
        }

        res.json(result);
    });
};  

const searchStores = (req, res) => {

    const { keyword } = req.query;

    // Validation
    if (!keyword) {
        return res.status(400).json({
            message: "Keyword is required"
        });
    }

    const sql = `
    SELECT
        s.id,
        s.name,
        s.email,
        s.address,
        ROUND(AVG(r.rating),1) AS averageRating
    FROM stores s
    LEFT JOIN ratings r
    ON s.id = r.store_id
    WHERE
        s.name LIKE ?
        OR
        s.address LIKE ?
    GROUP BY s.id
    `;

    db.query(
        sql,
        [`%${keyword}%`, `%${keyword}%`],
        (err, result) => {

            if(err){
                return res.status(500).json(err);
            }

            res.json(result);

        }
    );
};

module.exports = {
    getAllStores,
    searchStores
};