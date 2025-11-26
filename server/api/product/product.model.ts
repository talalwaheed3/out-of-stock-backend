import mongoose, { Schema, model } from "mongoose";
import { IProduct, IProductDetail, IProductReview } from "./product.interface";

const ProductSchema: Schema = new Schema({
  img: { type: String, required: true },
  trending: { type: Boolean, default: false },
  topRated: { type: Boolean, default: false },
  bestSeller: { type: Boolean, default: false },
  new: { type: Boolean, default: true },
  banner: { type: Boolean, default: false },
  price: { type: Number, required: true },
  rating: { type: Number, required: false },
  status: { type: String },
  quantity: { type: Number, requried: true },
  related_images: { type: [String], default: ["related-img-1.png", "related-img-2.png", "related-img-3.png",] },
  sizes: { type: [String], default: ['SM', 'L', 'XL'] },
  weight: { type: Number, default: null },
  dimension: { type: String, default: null },
  big_img: { type: String, default: '' },
  colors: { type: [String], default: ['Black', 'White'] },
  thumb_img: { type: String, default: 'thumb_img.png' },
  sm_desc: { type: String, requried: true },
  banner_img: { type: String, default: '' },
  parentCategory: { type: String, default: 'Parent-Category' },
  category: { type: String, required: true },
  brand: { type: String, default: 'Brand' },
  title: { type: String, required: true },
  
}, { timestamps: true })

const ReviewSchema = new Schema({
    img: { type: String},
    name: { type: String},
    time: { type: String},
    rating: { type: Number},
    review_desc: { type: String }
}, { _id: false })

const ProductReviewsSchema: Schema = new Schema({
  product_id: {type: mongoose.Types.ObjectId, ref: "products", required: true},
  reviews: { type: [ReviewSchema], default: [{
    img: "img1",
    name: "Dummy-User",
    time: "00-00-0000",
    rating: 10,
    review_desc: "Lorem ipsum dolor sit amet.",
  }] }
})

const ProductDetailsSchema: Schema = new Schema({
  product_id: {type: mongoose.Types.ObjectId, required: true},
  details: { 
    details_text: { type: String, default: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dignissimos ipsam asperiores ad, quia quidem perferendis alias? Totam, qui deserunt neque cum provident blanditiis quia unde nam maiores, similique consectetur culpa!" },
    details_list: { type: [String], default: [
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatem, tempore asperiores explicabo nam iste quia? Adipisci?",
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quas voluptate voluptates iusto temporibus odio aliquid veritatis cupiditate aut? Ducimus!",
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Temporibus eius dolorum cupiditate?"
  ]  },
    details_text_2: { type: String, default: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus, rerum cum a maxime aut earum illum excepturi hic sed nostrum quis ipsa eos quos ratione cumque qui numquam soluta ipsam sint repellendus dolores. Delectus distinctio magni dolore error commodi earum?" }
 }, 
})

ProductSchema.virtual("productDetail", {
  ref: "product_details",
  localField: '_id',
  foreignField: 'product_id',
  justOne: false
});

ProductSchema.virtual("productReview", {
  ref: "product_reviews",
  localField: "_id",
  foreignField: "product_id",
  justOne: false
});

ProductSchema.virtual("orderItem", {
  ref: "order_items", 
  localField: "_id",
  foreignField: 'product_id',
  justOne: false
})

ProductSchema.set("toObject", { virtuals: true });
ProductSchema.set("toJSON", { virtuals: true });

const Product = model<IProduct>("products", ProductSchema)
export const ProductDetails = model<IProductDetail>("product_details", ProductDetailsSchema);
export const ProductReviews = model<IProductReview>("product_reviews", ProductReviewsSchema);
export default Product;


