import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Todo name is required"],
      trim: true,
      minlength: [1, "Todo name cannot be empty"],
      maxlength: [255, "Todo name cannot be longer than 255 characters"],
    },
    done: {
      type: Boolean,
      default: false,
    },
  },

  {
    timestamps: true,
    versionKey: false,
  },
);

export const Todo = mongoose.model("Todo", todoSchema);
