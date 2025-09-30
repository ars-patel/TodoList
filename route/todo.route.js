const express = require("express");
const router = express.Router();
const todoController = require("../controller/todo.controller");

router.get("/", todoController.getTodos);
router.post("/", todoController.createTodo);
router.put("/:id", todoController.updateTodo);
router.delete("/:id", todoController.deleteTodo);
router.get("/get", todoController.getTodoId)

module.exports = router;