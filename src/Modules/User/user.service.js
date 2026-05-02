import { decrypt } from "../../Utils/security/encytpion.security.js";
import { successResponse } from "../../Utils/response/succeess.response.js";
import { deleteOne, findById, findByIdAndUpdate, findOneAndUpdate, updateOne } from "../../DB/database.respository.js";
import UserModel from "../../DB/models/user.model.js";
import { compareHash, generateHash } from "../../Utils/security/hash.security.js";
import { HashEnum } from "../../Utils/enums/security.enum.js";
import { BadRequestException, ForbiddenException, NotFoundException, UnauthorizedException } from "../../Utils/response/error.response.js";
import { RoleEnum } from "../../Utils/enums/user.enum.js";



export const getprofile = async ( req , res )=>{

    req.user.phone = await decrypt( req.user.phone );


    return successResponse({
        res,
        message :"Done" ,
        statusCode : 200,
        data : req.user ,
    });

};

export const updateProfilepic = async ( req , res )=>{

    const user = await findByIdAndUpdate({ 
        model :UserModel , 
        id : req.user._id , 
        update : { profilepic : req.file.finalPath } 
    });



    return successResponse({
        res,
        message :"Done" ,
        statusCode : 200,
        data : { user } ,
    });

};

export const updateCoverpic = async ( req , res )=>{

    const user = await findByIdAndUpdate({ 
        model :UserModel , 
        id : req.user._id , 
        update : { coverImages : req.files?.map((file) => file.finalPath) } ,
    });



    return successResponse({
        res,
        message :"Done" ,
        statusCode : 200,
        data : { user } ,
    });

};

export const updatePassword = async ( req , res )=>{

    const { oldPassword , newPassword , confirmNewPassword } = req.body;

    const user = await findById({
        model :UserModel , 
        id : req.user._id
    });

    const isValidpassword = compareHash({
        plainText : oldPassword,
        cipherText : user.password,
        algo :HashEnum.Argon,
    });

    if(!isValidpassword) throw BadRequestException({message : "Invalid Password"});

    const hashPassword = await generateHash({
        plainText : newPassword,
        algo: HashEnum.Argon,
    });

    await updateOne({
        model : UserModel ,
        filter:{
            _id: req.user._id
        },
        update:{
            password:hashPassword
        },
    });



    return successResponse({
        res,
        message :"Password Update Successfully" ,
        statusCode : 200,
    });

};

export const freezeAccount = async ( req , res )=>{

    const { userId } = req.params;

    if (userId && req.user.role !== RoleEnum.Admin)
        throw ForbiddenException({ 
        message :" You are not Authorized "
    });
    const updateUser = await findOneAndUpdate({
        model : UserModel,
        filter:{
            _id:userId || req.user._id , freezedAt : {$exists : false}
        },
        update :{
            freezedAt : Date.now(),
            freezedBy: req.user._id,
            $unset :{
                restoredBy: true,
                restoredAt: true,
            },
        },
    });
    return successResponse({
        res,
        message :"Your Account Freezed Successfully" ,
        statusCode : 200,
        data : {updateUser}
    });

};

export const restoreAccount = async ( req , res )=>{

    const { userId } = req.params;


    const updateUser = await findOneAndUpdate({
        model : UserModel,
        filter:{
            _id:userId , 
            freezedAt : {$exists : true},
            freezedBy : {$ne : userId },
        },
        update :{
            restoredAt : Date.now(),
            restoredBy: req.user._id,
            $unset :{
                freezedAt: true,
                freezedBy: true,
            },
        },
    });
    return successResponse({
        res,
        message :"Your Account Restored Successfully" ,
        statusCode : 200,
        data : {updateUser}
    });

};

export const haedDeleteAccount = async ( req , res )=>{

    const { userId } = req.params;

    const user = await deleteOne({
        model : UserModel,
        filter :{
            _id:userId,
        },
    });
    if(!user) 



     user.deletedCount
    ? successResponse({
        res,
        message :"Your Account Deleted Successfully" ,
        statusCode : 200,
        data : {updateUser}
    }) :  NotFoundException({message : " User Not Found "});

};

