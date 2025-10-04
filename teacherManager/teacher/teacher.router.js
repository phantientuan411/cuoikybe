import { getAllTeacher, newTeacher} from "./teacher.controller.js";
import express from "express";

const teacherRouter = express.Router();

teacherRouter.get("/", getAllTeacher);
teacherRouter.post('/newTeacher', newTeacher)

export default teacherRouter