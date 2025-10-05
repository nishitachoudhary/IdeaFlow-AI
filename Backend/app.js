const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv")
const ideaRouter = require("./routes/ideas");
const handleError = require("./utils/handleError");
const AppError = require("./utils/AppError");

dotenv.config();
const app = express();

app.use(
  cors({
    origin: "*",
  })
);

app.use(express.json());

app.use("/api/ideas",ideaRouter)

app.get("/",(req,res)=>{
    throw new AppError("THis route is not implemented",404)
})



app.use(handleError)

module.exports = app
