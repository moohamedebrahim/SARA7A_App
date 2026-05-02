import mongoose from "mongoose";

const tokenSchema = new mongoose.Schema(  
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        jti :{
            type: String,
            required: true,
        },
        expiresIn:{
           type : Date,
           required: true, 
        }
    },
    { 
     timestamps: true , 
    }
);

tokenSchema.index("expiresIn", { expireAfterSeconds: 0 });

const TokenModel = mongoose.model.Token || mongoose.model("Token", tokenSchema);
export default TokenModel;