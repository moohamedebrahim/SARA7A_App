import joi from "joi";
import { generalfields } from "../../Middlewares/validation.middleware.js";


export const sendMassageValidation = {
    params : joi.object({
        receiverId : generalfields.id.required(),
    }),
    body : joi.object({
        content : joi.string().min(2).max(500).required().messages({
            "any.required":"Contant is Required",
            "string.min":"Message Must be at least 2 chareacters long",
            "string.max":"Message Mustn't exceed 500 chareacters"
        }),
    })
}