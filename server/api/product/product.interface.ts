import { ObjectId } from "mongoose";

export interface IProduct {
  _id?: string | ObjectId;
  img: string;
  trending?: boolean;
  topRated?: boolean;
  bestSeller?: boolean;
  new?: boolean;
  banner?: boolean;
  price:number;
  rating?:number;
  status?:string;
  quantity:number;
  related_images?: string[];
  sizes?: string[];
  weight?: number;
  dimension?: string;
  big_img?: string;
  colors?: string[];
  thumb_img?: string;
  sm_desc: string;
  banner_img?: string;
  parentCategory?: string;
  category: string;
  brand?: string;
  title: string;

}

export interface IProductDetail{
  details: {
    details_text: string;
    details_list: string[];
    details_text_2: string;
};
}

export interface IProductReview{
  reviews:{
    img: string;
    name: string;
    time: string;
    rating: number;
    review_desc: string;
  }[]
}
