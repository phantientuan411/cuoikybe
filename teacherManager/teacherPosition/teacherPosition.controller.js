import teacherPositionModel from "./teacherPosition.model.js";

const getAllTeacherPosition = async (req, res) => {
    try {
        const teacherPosition = await teacherPositionModel.find({})
        if (teacherPosition.length === 0) {
            return res.status(404).send({
                message: "Không tìm thấy teacherPosition"
            });
        }
        res.status(200).send({
            data: teacherPosition,
            message: "Danh sách teacherPosition"
        })

    } catch (error) {
         return res.status(500).send({
            message: error.message
        });
    }
}
const newTeacherPosition = async (req, res) => {
    try {
        const { name, code, des } = req.body;
        
        if (!name || !code || !des) {
            return res.status(400).send({
                message: "Hãy điền đầy đủ thông tin"
            });
        }

        const existingTeacherPosition = await teacherPositionModel.findOne({ code });
        if (existingTeacherPosition) {
            return res.status(409).send({
                message: "TeacherPosition đã tồn tại"
            });
        }

        const teacherPosition = await teacherPositionModel.create({
            name,
            code,
            des
        });

        return res.status(201).send({
            data: teacherPosition,
            message: "Tạo teacherPosition thành công"
        });

    } catch (error) {
        console.error("Error creating teacherPosition:", error);
        return res.status(500).send({
            message: "Lỗi server: " + error.message
        });
    }
};
export {
    getAllTeacherPosition,
    newTeacherPosition

}