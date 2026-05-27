import mongoose from "mongoose";
import { Todo } from "../models/todo.model.js";

export function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

export async function findAllTodos() {
  return Todo.find().sort({ createdAt: -1 }).lean();
}

export async function findTodoById(id) {
  return Todo.findById(id).lean();
}

export async function createTodo(payload) {
  return Todo.create({
    name: payload.name,
    done: false,
  });
}

export async function updateTodoById(id, payload) {
  return Todo.findByIdAndUpdate(
    id,
    {
      $set: {
        name: payload.name,
        done: payload.done,
      },
    },
    {
      new: true,
      runValidators: true,
    },
  ).lean();
}

export async function deleteTodoById(id) {
  return Todo.findByIdAndDelete(id).lean();
}
