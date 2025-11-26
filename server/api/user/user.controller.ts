import { IUser } from "./user.interface"
import User from './user.model'

export const createUser = async (req: any, res: any) => {
  try{
    if(!req.body.name || !req.body.email || !req.body.password){
      return res.status(400).json({ status: 'failed', message: 'name, email and password is required' })
    }

    const user: IUser = req.body;
    const newUser = await new User(user).save();
    return res.status(200).json({
      status: 'success',
      message: 'User created successfully',
      data: newUser
    })
  }catch(error: any){
    return res.status(500).json({ message: "Error while creating new user:", error: error.message })
  }
}

export const getAllUsers = async (req: any, res: any) => {
  try{
    const users = await User.find();
    return res.status(200).json({ status: "success", message: "Users retrieved successfully.", users: users })
  }catch(error){
    return res.status(500).json({ message: "Error while fetching users:", error: error })
  }
}
