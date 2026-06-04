// require("./config/db");

// const express = require("express");
// const cors = require("cors");

// const authRoutes =
// require("./routes/authRoutes");

// const app = express();


// app.use(cors());
// app.use(express.json());

// app.use("/api/auth", authRoutes);

// app.listen(5000, () => {    
//   console.log("Server Started");
// });

// // const verifyToken =
// // require("./middleware/authMiddleware");

// // app.get(
// //   "/profile",
// //   verifyToken,
// //   (req, res) => {

// //     res.json({
// //       message:
// //       "Protected Route Accessed",
// //       user:req.user
// //     });

// // });

// const verifyToken =
// require("./middleware/authMiddleware");

// const authorizeRoles =
// require("./middleware/roleMiddleware");

// app.get(
//   "/admin-dashboard",
//   verifyToken,
//   authorizeRoles("admin"),
//   (req, res) => {

//     res.json({
//       message:
//       "Welcome Admin Dashboard"
//     });

//   }
// );


require("dotenv").config();
require("./config/db");

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const storeRoutes =require("./routes/storeRoutes");
const ratingRoutes =require("./routes/ratingRoutes");
const ownerRoutes =require("./routes/ownerRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/stores",storeRoutes);
app.use("/api/ratings", ratingRoutes);
app.use("/api/owner",ownerRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("Server Running");
});

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server Started on Port ${PORT}`);
});