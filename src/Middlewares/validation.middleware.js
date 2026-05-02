import { Types } from "mongoose";
import { BadRequestException } from "../Utils/response/error.response.js";
import { GenderEnum, ProviderEnum, RoleEnum } from "../Utils/enums/user.enum.js";
import joi from "joi";

export const generalfields = {
  firstName: joi
    .string()
    .alphanum()
    .min(2)
    .max(25)
    .messages({
      "any.required": "FirstName is required",
      "string.min": "FirstName must be at least 2 characters",
      "string.max": "FirstName must be at most 25 characters",
    }),

  lastName: joi
    .string()
    .alphanum()
    .min(2)
    .max(25)
    .messages({
      "any.required": "LastName is required",
      "string.min": "LastName must be at least 2 characters",
      "string.max": "LastName must be at most 25 characters",
    }),

  email: joi.string().email({
    minDomainSegments: 1,
    maxDomainSegments: 3,
    tlds: { allow: ["com", "net", "org", "edu"] },
  }),

  password: joi.string(),

  confirmpassword: joi.ref("password"),

  age: joi.number().positive().integer(),

  phone: joi
    .string()
    .pattern(/^(\+20|020|0)?1[0125][0-9]{8}$/)
    .messages({
      "string.pattern.base":
        "Phone number must be a valid Egyptian number",
    }),

  id: joi.string().custom((value, helper) => {
    if (!Types.ObjectId.isValid(value)) {
      return helper.message("Invalid Object Format");
    }
    return value;
  }),

  gender: joi.string().valid(...Object.values(GenderEnum)),

  role: joi.string().valid(...Object.values(RoleEnum)),

  provider: joi.string().valid(...Object.values(ProviderEnum)),

  file: {
    fieldname: joi.string(),
    originalname: joi.string(),
    encoding: joi.string(),

    mimetype: joi.string(), 

    size: joi.number().positive(), 
    destination: joi.string(),
    filename: joi.string(),
    path: joi.string(),
    finalPath: joi.string(),
  },
  otp:joi.string().pattern(/^[0-9]{6}$/)
};


export const validation = (Schema) => {
  return (req, res, next) => {
    const validationError = [];

    for (const key of Object.keys(Schema)) {
      const result = Schema[key].validate(req[key], {
        abortEarly: false,
      });

      if (result.error) {
        validationError.push({
          key,
          details: result.error.details,
        });
      }
    }

    if (validationError.length) {
      throw BadRequestException(
        { message: "validationError" },
        validationError
      );
    }

    return next();
  };
};