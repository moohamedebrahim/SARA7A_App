import mongoose , {Schema} from "mongoose";

const messageSchema = new mongoose.Schema(  
    {
       content :{
        type : String,
        required : true,
        minLength : [2 , "Message Must be at least 2 chareacters long"],
        maxLength : [500 , "Message Mustn't exceed 500 chareacters"],
        tirm : true,
       },
       receiverId :{
        type : mongoose.Schema.Types.ObjectId,
        ref :"User",
        required : true,
       },
       senderId :{
        type : mongoose.Schema.Types.ObjectId,
        ref :"User",
       },

    },
    { 
     timestamps: true , 
    }
);


const messageModel =  mongoose.model("Message", messageSchema);

export default messageModel;