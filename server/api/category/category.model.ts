import { Schema, model } from "mongoose";
import { ICategory } from "./category.interface";

const categorySchema: Schema<ICategory> = new Schema({
  name: { type: String, trim: true, required: true, unique: true }
})

const Category = model<ICategory>("category", categorySchema);
export default Category;
