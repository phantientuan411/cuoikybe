import mongoose from 'mongoose'
import degreesSchema from '../degrees/degrees.model.js'
const teacherSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
    },

    name: {
        type: String,
        required: true
    },
    code: {
        type: String,
        unique: true,
        required: true
    },
    startDate: Date,
    endDate: Date,
    isActive: {
        type: Boolean,
        required: true
    },
    isDeleted: {
        type: Boolean,
        required: true
    },
    teacherPositionsId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'teacherPositions',
    },
    degrees: {
        type: [degreesSchema],
        default: []
    }

},
{
    timestamps: true

})
const teacherModel = mongoose.model('teachers', teacherSchema)
export default teacherModel 