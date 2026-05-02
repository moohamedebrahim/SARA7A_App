import { Router } from "express";
import * as massageValidtion from "./message.validation.js";
import * as massageService from "./message.service.js";
import { validation } from "../../Middlewares/validation.middleware.js";
import { authentication, authorization } from "../../Middlewares/auth.middleware.js";
import { RoleEnum, TokenTypeEnum } from "../../Utils/enums/user.enum.js";
const router = Router();

router.post(
    "/send-message/:receiverId",
    validation(massageValidtion.sendMassageValidation), 
    massageService.sendMassage 
);
router.get(
    "/get-message-admin{/:receiverId}",
    authentication({tokenType : TokenTypeEnum.Access}) , 
    authorization({accessRoles : [RoleEnum.Admin]}) ,
    massageService.getMassage 
);
router.get(
    "/get-message",
    authentication({tokenType : TokenTypeEnum.Access}) , 
    authorization({accessRoles : [RoleEnum.User]}) ,
    massageService.getMassage 

);


export default router;