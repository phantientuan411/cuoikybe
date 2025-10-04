import { getAllUsers } from "./user.controller.js";
import exprees from "express"
const userRouter = exprees.Router()
userRouter.get("/", getAllUsers)
export default userRouter