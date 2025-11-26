import mongoose, { Schema, model } from "mongoose";
import { IOrder, IOrderItem } from "./order.interface";

const OrderSchema: Schema<IOrder> = new Schema({
  user_id: { type: mongoose.Types.ObjectId, required: true },
  total_bill: { type: Number, required: true },
  total_quantity: { type: Number, required: true }
})


const OrderItemSchema: Schema = new Schema({
  order_id: { type: mongoose.Types.ObjectId, required: true },
  product_id: { type: mongoose.Types.ObjectId, required: true },
  quantity: { type: Number, required: true },
  total_price: { type: Number, requried: true }
})

OrderSchema.virtual("orderItem", {
  ref: 'order_items',
  localField: '_id',
  foreignField: 'order_id',
  justOne: false
})
OrderSchema.set("toObject", { virtuals: true });
OrderSchema.set("toJSON", { virtuals: true });

export const OrderItem = model<IOrderItem>("order_items", OrderItemSchema)

const Order = model<IOrder>("orders", OrderSchema)
export default Order;
