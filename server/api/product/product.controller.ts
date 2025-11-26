import { IProduct, IProductReview } from "./product.interface";
import Product, { ProductDetails, ProductReviews } from "./product.model";
import mongoose from "mongoose";

const ObjectId = mongoose.Types.ObjectId;

export const createProduct = async (req: any, res: any) => {
  try {
    const requried_fields = ["img, price, quantity, sm_desc, category, title"];
    const missing_fields = requried_fields.filter((field) =>
      Object.keys(req.body).includes(field)
    );
    if (missing_fields.length > 0)
      return res.status(400).json({
        status: "failed",
        message: `${missing_fields} fields are required.`,
      });

    const result = await new Product({
      img: req.body.img,
      trending: req.body?.trending,
      topRated: req.body?.topRated,
      bestSeller: req.body?.bestSeller,
      new: req.body?.new,
      banner: req.body?.banner,
      price: req.body.price,
      rating: req.body?.rating,
      status: req.body?.status,
      quantity: req.body.quantity,
      related_images: req.body?.related_images,
      sizes: req.body.sizes,
      weight: req.body?.weight,
      dimension: req.body?.dimension,
      big_img: req.body?.big_img,
      colors: req.body.colors,
      thumb_img: req.body.thumb_img,
      sm_desc: req.body.sm_desc,
      banner_img: req.body?.banner_img,
      parentCategory: req.body.parentCategory,
      category: req.body.category,
      brand: req.body.brand,
      title: req.body.title,
    })
      .save()
      .then(async (product) => {
        console.log("here");
        const newProductDetail = await new ProductDetails({
          product_id: product._id,
        }).save();

        const newProductReview = await new ProductReviews({
          product_id: product._id,
        }).save();
        return {
          product: product,
          productDetails: newProductDetail,
          productReview: newProductReview,
        };
      });

    return res.status(200).json({
      status: "success",
      message: "Product created successfully!!",
      product: result.product,
      productDetail: result.productDetails,
      productReview: result.productReview,
    });
  } catch (error) {
    return res.status(500).json({
      status: "failed",
      message: "Error during creating new product.",
      error: error,
    });
  }
};

export const createMultipleProducts = async (req: any, res: any) => {
  try {
    const products = req.body;
    if (!Array.isArray(products) || products.length === 0)
      return res.status(400).json({
        status: "failed",
        message: "Request body must be a non-empty array of products.",
      });

    const required_fields = [
      "img",
      "price",
      "quantity",
      "sm_desc",
      "category",
      "title",
    ];
    const invalidProducts = products.filter((p) =>
      required_fields.some((field) => !p[field])
    );

    if (invalidProducts.length > 0) {
      return res.status(400).json({
        status: "failed",
        message: "Some products are missing required fields.",
        invalidProducts,
      });
    }
    const insertedProducts = (await Product.insertMany(
      products.map((p) => ({
        img: p.img,
        trending: p?.trending,
        topRated: p?.topRated,
        bestSeller: p?.bestSeller,
        new: p?.new,
        banner: p?.banner,
        price: p.price,
        rating: p?.rating,
        status: p?.status,
        quantity: p.quantity,
        related_images: p?.related_images,
        sizes: p.sizes,
        weight: p?.weight,
        dimension: p?.dimension,
        big_img: p?.big_img,
        colors: p.colors,
        thumb_img: p.thumb_img,
        sm_desc: p.sm_desc,
        banner_img: p?.banner_img,
        parentCategory: p.parentCategory,
        category: p.category,
        brand: p.brand,
        title: p.title,
      })),
      { runValidators: true, rawResult: false } as any
    )) as unknown as IProduct[];
    const productReviewDocs = insertedProducts.map((product, i) => {
      return {
        product_id: product._id,
        reviews: products[i].reviews,
      };
    });
    const productDetailDocs = insertedProducts.map((product, i) => {
      return {
        product_id: product._id,
        details: products[i].datails,
      };
    });

    const [insertedProductDetails, insertedProductReviews] = await Promise.all([
      ProductDetails.insertMany(productDetailDocs),
      ProductReviews.insertMany(productReviewDocs),
    ]);
    // const results = await Promise.all(
    //   products.map(async (p) => {
    // const product = await new Product({
    //   img: p.img,
    //   trending: p?.trending,
    //   topRated: p?.topRated,
    //   bestSeller: p?.bestSeller,
    //   new: p?.new,
    //   banner: p?.banner,
    //   price: p.price,
    //   rating: p?.rating,
    //   status: p?.status,
    //   quantity: p.quantity,
    //   related_images: p?.related_images,
    //   sizes: p.sizes,
    //   weight: p?.weight,
    //   dimension: p?.dimension,
    //   big_img: p?.big_img,
    //   colors: p.colors,
    //   thumb_img: p.thumb_img,
    //   sm_desc: p.sm_desc,
    //   banner_img: p?.banner_img,
    //   parentCategory: p.parentCategory,
    //   category: p.category,
    //   brand: p.brand,
    //   title: p.title,
    // }).save();
    //     console.log("here");
    //     const newProductDetail = await new ProductDetails({
    //       product_id: product._id,
    //       details: p.details,
    //     }).save();

    //     const newProductReview = await new ProductReviews({
    //       product_id: product._id,
    //       reviews: p.reviews,
    //     }).save();
    //     return {
    //       product: product,
    //       productDetails: newProductDetail,
    //       productReview: newProductReview,
    //     };
    //   })
    // );

    return res.status(200).json({
      status: "success",
      message: "Product created successfully!!",
      products: insertedProducts,
      ProductDetails: insertedProductDetails,
      ProductReviews: insertedProductReviews,
    });
  } catch (error: any) {
    return res.status(500).json({
      status: "failed",
      message: "Error during creating new product.",
      error: error.message,
    });
  }
};

export const getAllProducts = async (req: any, res: any) => {
  try {
    console.log("here");
    const products = await Product.find()
      .populate("productDetail")
      .populate("productReview");
    return res.status(200).json({
      status: "success",
      message: "Products retreived successfully!!",
      products: products,
    });
  } catch (error) {
    return res.status(500).json({
      status: "failed",
      message: "Error while retreiving Products",
      error: error,
    });
  }
};

export const getProduct = async (req: any, res: any) => {
  try {
    if (!req.params._id)
      return res.status(400).json({
        status: "failed",
        message: "Product id is requried.",
      });

    const product = await Product.findById(req.params._id);

    if (product)
      return res.status(200).json({
        status: "success",
        message: "Product found successfully",
        product: product,
      });
    else
      return res
        .status(404)
        .json({ status: "failed", message: "Product not found." });
  } catch (error) {
    return res.status(500).json({
      status: "failed",
      message: "Error while retreiving Product",
      error: error,
    });
  }
};

export const updateProductById = async (req: any, res: any) => {
  try {
    if (!req.body)
      return res
        .status(400)
        .json({ status: "failed", message: "Product body is required." });

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params._id,
      req.body
    );
    return res.status(200).json({
      status: "success",
      message: "Product updated successfully!!",
      updatedProduct: updatedProduct,
    });
  } catch (error) {
    return res.status(500).json({
      status: "failed",
      message: "Error while updating Product",
      error: error,
    });
  }
};

export const deleteProductById = async (req: any, res: any) => {
  try {
    if (!req.params._id)
      return res
        .status(400)
        .json({ status: "failed", message: "Product id is required." });

    const product_id = new ObjectId(req.params._id);

    await ProductDetails.findOneAndDelete({ product_id: product_id });
    await ProductReviews.findOneAndDelete({ product_id: product_id });
    await Product.findByIdAndDelete(product_id);

    res
      .status(200)
      .json({ status: "success", message: "Product deleted successfully." });
  } catch (error) {
    return res.status(500).json({
      status: "failed",
      message: "Error while deleting Product",
      error: error,
    });
  }
};

export const getProductByCategoryWhereProductIsInStockAndRatingIsGreaterThan5 =
  async (req: any, res: any) => {
    try {
      const products = await Product.aggregate([
        {
          $match: { parentCategory: "Clothing & Oil", rating: { $gte: 3.5 } },
        },
        {
          $lookup: {
            from: "product_details",
            localField: "_id",
            foreignField: "product_id",
            as: "productDetail",
          },
        },
        {
          $lookup: {
            from: "product_reviews",
            localField: "_id",
            foreignField: "product_id",
            as: "ProductReview",
          },
        },
        {
          $facet: {
            data: [
              { $skip: 0 }, // for pagination if needed
              { $limit: 10 }, // change this to control number of products
            ],
            totalCount: [{ $count: "totalProducts" }],
          },
        },
      ]);

      if (products.length === 0)
        return res
          .status(404)
          .json({ status: "failed", message: "Product not found" });

      return res.status(200).json({
        status: "success",
        message: "Products retreived successfully",
        products: products,
      });
    } catch (error: any) {
      res.status(500).json({
        status: "failed",
        message: "Error while fetching products",
        error: error.message,
      });
    }
  };

export const getAveragPriceOfProductsForEachBrandWhereProductQunatityIsGreaterThan2 =
  async (req: any, res: any) => {
    try {
      const products = await Product.aggregate([
        {
          $match: { quantity: { $gt: 2 } },
        },
        {
          $group: { _id: "$brand", averagePrice: { $avg: "$price" } },
        },
        {
          $project: { _id: 0, brand: "$_id", averagePrice: 1 },
        },
      ]);
      return res.status(200).json({
        status: "success",
        message: "Products retrieved successfully",
        data: products,
      });
    } catch (error: any) {
      return res.status(500).json({
        status: "failed",
        messge: "Error while fetching products",
        error: error.message,
      });
    }
  };

export const getTotalStockValueByCategory = async (req: any, res: any) => {
  try {
    const products = await Product.aggregate([
      {
        $group: {
          _id: "$category",
          totalStockValue: { $sum: { $multiply: ["$price", "$quantity"] } },
        },
      },
      {
        $project: { _id: 0, category: "$_id", totalStockValue: 1 },
      },
      {
        $sort: { totalStockValue: -1 }
      }
    ]);
    return res.status(200).json({
      status: "success",
      message: "Products retrieved successfully",
      data: products,
    });
  } catch (error: any) {
    return res.status(500).json({
      status: "failed",
      messge: "Error while fetching products",
      error: error.message,
    });
  }
};

export const getCountOfNewAndTrendingProductsByParentCategory = async (
  req: any,
  res: any
) => {
  try {
    const products = await Product.aggregate([
      {
        $match: { new: true, trending: true },
      },
      {
        $group: { _id: "$parentCategory", count: { $sum: 1 } },
      },
      {
        $project: { _id: 0, category: "$_id", count: 1 },
      },
    ]);
    return res.status(200).json({
      status: "success",
      message: "Products retrieved successfully",
      data: products,
    });
  } catch (error: any) {
    return res.status(500).json({
      status: "failed",
      messge: "Error while fetching products",
      error: error.message,
    });
  }
};
