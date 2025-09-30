const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const todoRoutes = require("./route/todo.route");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/todos", todoRoutes);

mongoose
  .connect("mongodb://127.0.0.1:27017/todoapp")
  .then(() => {
    console.log("Mongodb Connected");
  })
  .catch((error) => console.log("Error", error.message));

app.listen(3000, () => {
  console.log("Server is running on port http://localhost:3000");
});
