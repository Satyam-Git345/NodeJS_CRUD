const express = require("express");
require("dotenv").config();
const cors = require("cors");
const bodyParser = require("body-parser");
const app = express();
const db = require("./app/models");
const blogRoutes=require('./app/routes/blog.routes');

app.use(cors());
app.use(bodyParser.json());
const PORT = process.env.PORT || 5000;


app.use(express.json());
app.use('/api/v1/blog',blogRoutes)

db.sequelize.sync();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
