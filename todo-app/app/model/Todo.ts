import { model, models, Schema } from "mongoose";

export interface TodoDocument {
  text: string;
  userID: string;
  completed: boolean;
  createdAt: Date;
}

const TodoSchema = new Schema<TodoDocument>(
  {
    text: {
      type: String,
      required: true,
      trim: true,
    },
    userID: {
      type: String,
      required: true,
      index: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export const Todo = models.Todo || model<TodoDocument>("Todo", TodoSchema);
