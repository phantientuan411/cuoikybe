import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import teacherRouter  from './teacherManager/teacher/teacher.router.js'
import router from "./teacherManager/teacherPosition/teacherPosition.router.js"
import userRouter from './userManager/user.router.js'
const app = express()
app.use(express.json())
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))
dotenv.config()

const host = "localhost";
const port = 8698;

app.get('/', (req, res) => {
    res.send('Hello!')
});
app.use("/teachers", teacherRouter)
app.use("/teacherPosition", router)
app.use("/users", userRouter)
mongoose
    .connect(process.env.uri)
    .then((res) => {
        console.log(`connected to database ${mongoose.connection.db.databaseName} `);
        app.listen(port, host, () => {
            console.log(`Server running at http://${host}:${port}/`);
        });
    })
    .catch((err) => {
        console.log(err);
    }
    )
