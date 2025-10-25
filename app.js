const express = require("express");
const app = express();
const dotenv = require("dotenv");
dotenv.config();
const tasks = require("./routes/tasks");
const connectDB = require("./config/db");
const port = process.env.PORT || 3000;
const notFound = require("./middlewares/not-found");

app.use(express.json());


// connect to database
connectDB();

app.get("/" , (req,res) => {
    res.send("hello")
})
// Tasks

app.use("/api/v1/tasks" , tasks);

app.use(notFound);







app.listen(port, ()=> {
    console.log(`app is run on port ${port}`);
     
})