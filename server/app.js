const express = require('express');
const cors = require("cors");
const app = express();
const userRoutes = require("./routes/userRoutes");

//milldware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Routes
app.use("/api/v1/users",userRoutes)



module.exports = app ; 