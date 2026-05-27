import express from "express";
import {
  createTodo,
  deleteTodoById,
  findAllTodos,
  findTodoById,
  isValidObjectId,
  updateTodoById,
} from "../repositories/todo.repository.js";

export const todoRouter = express.Router();

function validateTodoName(name) {
  return (
    typeof name === "string" &&
    name.trim().length > 0 &&
    name.trim().length <= 255
  );
}

todoRouter.get("/", async (req, res) => {
  const todos = await findAllTodos();

  res.status(200).json({
    data: todos,
  });
});

todoRouter.get("/:id", async (req, res) => {
  const { id } = req.params;

  if (!isValidObjectId(id)) {
    return res.status(400).json({
      message: "Invalid todo ID",
    });
  }

  const todo = await findTodoById(id);

  if (!todo) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  return res.status(200).json({
    data: todo,
  });
});

todoRouter.post("/", async (req, res) => {
  const { name } = req.body;

  if (!validateTodoName(name)) {
    return res.status(422).json({
      message: "Todo name is required and must be 255 characters or less",
    });
  }

  const todo = await createTodo({
    name: name.trim(),
  });

  return res.status(201).json({
    message: "Todo created successfully",
    data: todo,
  });
});

todoRouter.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { name, done } = req.body;

  if (!isValidObjectId(id)) {
    return res.status(400).json({
      message: "Invalid todo ID",
    });
  }

  if (!validateTodoName(name)) {
    return res.status(422).json({
      message: "Todo name is required and must be 255 characters or less",
    });
  }

  if (typeof done !== "boolean") {
    return res.status(422).json({
      message: "Todo done status must be true or false",
    });
  }

  const todo = await updateTodoById(id, {
    name: name.trim(),
    done,
  });

  if (!todo) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  return res.status(200).json({
    message: "Todo updated successfully",
    data: todo,
  });
});

todoRouter.delete("/:id", async (req, res) => {
  const { id } = req.params;

  if (!isValidObjectId(id)) {
    return res.status(400).json({
      message: "Invalid todo ID",
    });
  }

  const todo = await deleteTodoById(id);

  if (!todo) {
    return res.status(404).json({
      message: "Todo not found",
    });
  }

  return res.status(200).json({
    message: "Todo deleted successfully",
  });
});
