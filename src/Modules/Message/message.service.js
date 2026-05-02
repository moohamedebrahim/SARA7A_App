import { create, find, findById } from "../../DB/database.respository.js";
import UserModel from "../../DB/models/user.model.js";
import messageModel from "../../DB/Models/message.model.js"
import { NotFoundException } from "../../Utils/response/error.response.js";
import { successResponse } from "../../Utils/response/succeess.response.js";

export const sendMassage = async (req, res)=>{
    const { receiverId } = req.params;
    const { content } = req.body;
    const user = await findById({
        model :UserModel ,
        id : receiverId ,
    });
    if(!user) throw NotFoundException({message : "Receiver Not Found"});


    const messaage = await create({
        model : messageModel , 
        data : [{
            content , 
            receiverId:user._id ,
        }],
    });
    return successResponse({
        res,
        statusCode :201 , 
        message : "Message Sent Successfully",
        data :{ messaage }
    });
};
export const getMassage = async (req, res)=>{
    
    const message = await find({
        model : messageModel,
    })


    return successResponse({
        res,
        statusCode :200 , 
        message : "Message Fethed Successfully",
        data :{ message }
    });
};