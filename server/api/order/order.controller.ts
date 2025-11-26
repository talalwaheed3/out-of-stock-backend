import Product from "../product/product.model";
import { IOrderItem } from "./order.interface";
import Order from "./order.model";
import { OrderItem } from "./order.model";

export const createOrder = async (req: any, res: any) => {
  try {
    console.log("req.body is:", req.body);
    if (!req.body.order || !req.body.orderItem)
      return res
        .status(404)
        .json({ status: "failed", message: "order and orderItem is required" });

    const order = req.body.order;
    const orderItems = req.body.orderItem;

    const newOrder = new Order({
      user_id: order.user_id, 
      total_bill: order.total_bill,
      total_quantity: order.total_quantity,
    });

    const savedOrder = await newOrder.save();
    const savedOrderItems = await Promise.all(
      orderItems.map(async (oItem: any) => {
        console.log("\n oItem is:", oItem)
        const item = new OrderItem({
          order_id: savedOrder._id,
          product_id: oItem.productId,
          quantity: oItem.quantity,
          total_price: oItem.total_price,
        });
        const savedOrderItem = await item.save();
        return { savedOrder: order, savedOrderItem: savedOrderItem };
      })
    );

    const updatingProductQuantity = await Product.bulkWrite(
      orderItems.map((orderItem: IOrderItem) => {
        return {
          updateOne: {
            filter: { _id: orderItem._id },
            update: { $inc: { quantity: -orderItem.quantity } }
          }
        }
      })
    )

    res
      .status(200)
      .json({
        status: "success",
        message: "Order added successfully",
        order: savedOrder,
        orderItem: savedOrderItems,
      });
  } catch (error: any) {
    return res
      .status(500)
      .json({
        status: "failed",
        message: "Error while adding order",
        error: error.message,
      });
  }
};

export const getAllOrders = async (req: any, res: any) => {
  try {
    const orders = await Order.find().populate("orderItem");
    res
      .status(200)
      .json({
        status: "success",
        message: "Orders retrieved successfully!!",
        orders: orders,
      });
  } catch (error) {
    return res
      .status(500)
      .json({
        status: "failed",
        message: "Error while fetching order",
        error: error,
      });
  }
};
