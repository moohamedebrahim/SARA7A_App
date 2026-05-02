import joi from "joi";
import { generalfields } from "../../Middlewares/validation.middleware.js";



export const  signupSchema = {
  body : joi.object({
  firstName : generalfields.firstName.required(),
  lastName : generalfields.lastName.required(),
  email : generalfields.email.required(),
  password : generalfields.password.required(),
  confirmpassword : generalfields.confirmpassword ,
  age :generalfields.age,
  phone : generalfields.phone
  }),
};

export const  LoginSchema = {
  body: joi.object({
    email : generalfields.email.required(),
    password : generalfields.password.required(),
  }) ,
};

export const  confirmEmailSchema = {
  body: joi.object({
    email : generalfields.email.required(),
    otp : generalfields.otp.required(),
  }) ,
};

export const  forgetPasswordSchema = {
  body: joi.object({
    email : generalfields.email.required(),
  }) ,
};
export const  resetPasswordSchema = {
  body: joi.object({
    email : generalfields.email.required(),
    otp : generalfields.otp.required(), 
    newPassword: generalfields.password.required(),
    confirmNewPassword : joi.ref("newPassword"),
  }),
};

