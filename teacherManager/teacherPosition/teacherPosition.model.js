import mongoose from 'mongoose'

const teacherPositionSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    code:{
        type: String,
        required: true
    },
    des:{
        type: String,
        required: true
    },
    isActived:{
        type: Boolean,
    },
    isDeleted:{
        type: Boolean,
    },
},
{
    timestamps: true
}   
)
const teacherPositionModel = mongoose.model('teacherpositions', teacherPositionSchema)
export default teacherPositionModel 