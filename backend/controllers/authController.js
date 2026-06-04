const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

// ================= REGISTER =================

const register = async (req, res) => {
  try {
    const { name, email, address, password } = req.body;

    // Name Validation
    if (name.length < 20 || name.length > 60) {
      return res.status(400).json({
        message: "Name must be between 20 and 60 characters"
      });
    }

    // Address Validation
    if (address.length > 400) {
      return res.status(400).json({
        message: "Address cannot exceed 400 characters"
      });
    }

    // Email Validation
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Invalid Email Format"
      });
    }

    // Password Validation
    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[@$!%*?&]).{8,16}$/;

    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        message:
          "Password must be 8-16 characters and contain one uppercase letter and one special character"
      });
    }

    // Check Existing Email
    const checkQuery =
      "SELECT * FROM users WHERE email = ?";

    db.query(checkQuery, [email], async (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (result.length > 0) {
        return res.status(400).json({
          message: "Email already exists"
        });
      }

      // Hash Password
      const hashedPassword =
        await bcrypt.hash(password, 10);

      const sql = `
      INSERT INTO users
      (name,email,address,password,role)
      VALUES(?,?,?,?,?)
      `;

      db.query(
        sql,
        [
          name,
          email,
          address,
          hashedPassword,
          "user"
        ],
        (err, result) => {

          if (err) {
            return res.status(500).json(err);
          }

          res.status(201).json({
            message: "User Registered Successfully"
          });

        }
      );

    });

  } catch (error) {
    res.status(500).json(error);
  }
};

// ================= LOGIN =================

const login = (req, res) => {

  const { email, password } = req.body;

  const sql =
    "SELECT * FROM users WHERE email=?";

  db.query(sql, [email], async (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const user = result[0];

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Password"
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role
      },
      "mysecretkey",
      {
        expiresIn: "1d"
      }
    );

    res.status(200).json({
      message: "Login Successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  });

};

// ================= CHANGE PASSWORD =================

const changePassword = async (req, res) => {

  const { oldPassword, newPassword } = req.body;

  // New Password Validation
  const passwordRegex =
    /^(?=.*[A-Z])(?=.*[@$!%*?&]).{8,16}$/;

  if (!passwordRegex.test(newPassword)) {
    return res.status(400).json({
      message:
        "New password must be 8-16 characters and contain one uppercase letter and one special character"
    });
  }

  const userId = req.user.id;

  const sql =
    "SELECT * FROM users WHERE id = ?";

  db.query(sql, [userId], async (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    const user = result[0];

    const isMatch =
      await bcrypt.compare(
        oldPassword,
        user.password
      );

    if (!isMatch) {
      return res.status(400).json({
        message: "Old Password Incorrect"
      });
    }

    const hashedPassword =
      await bcrypt.hash(newPassword, 10);

    db.query(
      "UPDATE users SET password=? WHERE id=?",
      [hashedPassword, userId],
      (err) => {

        if (err) {
          return res.status(500).json(err);
        }

        res.json({
          message:
            "Password Changed Successfully"
        });

      }
    );

  });

};

module.exports = {
  register,
  login,
  changePassword
};