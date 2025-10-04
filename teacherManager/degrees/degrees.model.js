import mongoose from 'mongoose';
const degreesSchema = new mongoose.Schema({
    type: { 
        type: String, 
        enum: ['Bachelor', 'Master', 'Doctorate'], // Giới hạn các giá trị có thể
        required: true 
    },
    school: { 
        type: String, 
        required: true 
    },
    major: { 
        type: String, 
        required: true 
    },
    year: { 
        type: Number, 
        required: true 
    },
    isGraduated: { 
        type: Boolean, 
        default: false 
    },
})
export default degreesSchema;