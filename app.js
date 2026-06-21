const express = require("express");
const app = express();

app.use(express.json());

const userRoutes = require("./routes/userRoutes");

app.use("/api/v1/users", userRoutes);

app.get("/", (req, res) => {
    res.send("User Management System API");
});

module.exports = app;