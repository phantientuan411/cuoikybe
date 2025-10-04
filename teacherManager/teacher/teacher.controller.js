import teacherModel from "./teacher.model.js";
import Random from "../../hooks/random.js";
import userModel from "../../userManager/user.model.js";

const getAllTeacher = async (req, res) => { 
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;

        if (page < 1 || limit < 1) {
            return res.status(400).send({
                message: "Page và limit phải lớn hơn 0"
            });
        }

        const skip = (page - 1) * limit;

         const [teachers, totalTeachers] = await Promise.all([
            teacherModel
                .find({}) 
                .populate({
                    path: 'userId', 
                    model: 'users', 
                    select: 'name role _id' 
                })
                .populate({
                    path: 'teacherPositionsId', 
                    model: 'teacherpositions', 
                    select: 'name code _id des'
                })
                .skip(skip)
                .limit(limit),
            
            teacherModel.countDocuments({})
        ]);
        const validTeachers = teachers.filter(teacher => teacher.userId && teacher.userId.role === 'TEACHER');

        const totalPages = Math.ceil(totalTeachers / limit);

        if (teachers.length === 0) {
            return res.status(404).send({
                data: [],
                message: "Không tìm thấy teacher",
                pagination: {
                    currentPage: page,
                    totalPages,
                    totalTeachers,
                    limit
                }
            });
        }

        res.status(200).send({
            data: teachers,
            message: "Danh sách teacher",
            pagination: {
                currentPage: page,
                totalPages,
                totalTeachers,
                limit,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1
            }
        });

    } catch (error) {
        return res.status(500).send({
            message: error.message
        });
    }
};

const newTeacher = async (req, res) => {
    try {
        const { 
            dob, name, phoneNumber, email, address, identity, 
            teacherPositionsId, degrees, 
            startDate, isActive, isDeleted, 
        } = req.body;

        if (!dob || !name || !phoneNumber || !email || !address || !identity || !teacherPositionsId || !startDate) {
            return res.status(400).send({
                message: "Hãy điền đầy đủ thông tin bắt buộc: tên, email, SĐT, địa chỉ, CMND/CCCD, ngày sinh, chức vụ, và ngày bắt đầu."
            });
        }
        
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(409).send({
                message: "Email đã tồn tại trong hệ thống."
            });
        }
        const existingUserPhone = await userModel.findOne({ phoneNumber });
        if (existingUserPhone) {
            return res.status(409).send({
                message: "Số điện thoại đã tồn tại trong hệ thống."
            });
        }
        const existingUserIdentity = await userModel.findOne({ identity });
        if (existingUserIdentity) {
            return res.status(409).send({
                message: "CMND/CCCD đã tồn tại trong hệ thống."
            });
        }   
        const user = await userModel.create({
            name,
            email,
            phoneNumber,
            address,
            identity,
            dob,
            isDeleted: isDeleted ?? false, 
            role: "TEACHER",
        });
        
        const teacher = await teacherModel.create({
            userId: user._id, 
            
            name, 
            
            code: Random(), 
            
            startDate: startDate,
            isActive: isActive ?? true, 
            isDeleted: isDeleted ?? false,
            teacherPositionsId: teacherPositionsId, 
            
            degrees: degrees || [],
        });

       
        return res.status(201).send({
            message: "Tạo giáo viên và tài khoản thành công",
            data: { teacher, user }
        });

    } catch (error) {
        return res.status(500).send({
            message: "Lỗi server: " + error.message
        });
    }
};

export {
    getAllTeacher,
    newTeacher
};