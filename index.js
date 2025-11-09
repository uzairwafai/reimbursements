const express = require("express");
const reimbRouter = require("./routes/reimbRouter");
const userRouter = require("./routes/userRouter");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const {tokenAuth} = require("./middlewares/auth");

const app = express();
const port = 3000;

app.listen(port, () => console.log(`Server is running on port ${port}`));

mongoose
  .connect(
    "mongodb+srv://uzairwafai:uaandws1@cluster0.zvn7ya0.mongodb.net/reimbursements"
  )
  .then(() => console.log("connected to Db"))
  .catch((err) => console.log(err));

app.use(bodyParser.json());
app.get("/", (req, res) => res.send("First route"));
app.use("/user",userRouter);
app.use("/",tokenAuth);
app.use("/", reimbRouter);


// index.js-->routes-->controllers-->repositories-->model