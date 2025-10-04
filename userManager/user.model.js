import mongoose, { Types } from 'mongoose'

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    phoneNumber:{
        type: String,
        required: true,
        unique: true
    },
    address: String,
    indentity:String,
    dob:Date,
    isDeleted:{
        type: Boolean,
        required: true
    },
    role:{
        type: String,
        required: true,
        enum:['STUDENT','TEACHER','ADMIN']

    }
})
const userModel = mongoose.model('users', userSchema)
export default userModel 