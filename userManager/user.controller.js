import userModel from "./user.model.js";
const getAllUsers = async (req, res) => { 
    try {
        const users = await userModel.find({});
        if (!users){
            res.status(404).send({
                message: "No users found"
            })
        }
        return res.status(200).send({
            data: users,
            message: "successfully"
        })
        
    } catch (error) {
        return res.status(500).send({
            message: error.message
        });
    }
};
export{
    getAllUsers

}