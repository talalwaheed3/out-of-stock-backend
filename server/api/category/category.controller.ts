import { ICategory } from "./category.interface"
import Category from "./category.model";

export const addNewCategory = async (req: any, res: any) => {
  try{
    if(!req.body.name)
      return res.json({message: "category name is required"})

    const category: ICategory = req.body;
    const newCategory = await new Category(category).save()
    return res.status(200).json({ status: "success", message: "Category added successfully!!", data: newCategory })
  }catch(error: any){
    return res.status(500).json({status: "failed", message: "Error while adding a new category", error: error})
  }
}
