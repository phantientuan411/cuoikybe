import { Router } from "express";
import { getAllTeacherPosition,newTeacherPosition } from "./teacherPosition.controller.js"
const router = Router()

router.get('/',getAllTeacherPosition);
router.post('/newTeacherPosition',newTeacherPosition);

export default router;