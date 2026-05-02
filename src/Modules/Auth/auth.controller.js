import { Router } from "express";
import * as authService from "./auth.service.js";
import * as authValidation from "./auth.validation.js";
import { validation } from "../../Middlewares/validation.middleware.js";
import { localFileUpload } from "../../Utils/multer/local.multer.js";
import { authentication } from "../../Middlewares/auth.middleware.js";
import { TokenTypeEnum } from "../../Utils/enums/user.enum.js";

const router = Router();

router.post(
    "/signup",
    validation(authValidation.signupSchema) , 
    authService.signUp
);

router.patch(
    "/confirm-email",
    validation(authValidation.confirmEmailSchema),
    authService.confirmEmail
);

router.post(
    "/signup",
    validation(authValidation.signupSchema) , 
    authService.signUp
);

router.post(
    "/login", 
    validation( authValidation.LoginSchema ), 
    authService.login
);

router.post("/refresh-token", authService.refreshToken);

router.post("/social-login", authService.loginwithGoogle);
router.post("/logout", authentication({tokenType : TokenTypeEnum.Access}) , authService.logout);
router.post("/logout-with-redis", authentication({tokenType : TokenTypeEnum.Access}) , authService.logoutWithRedis);
router.patch(
    "/forget-Password", 
    validation(authValidation.forgetPasswordSchema) , 
    authService.forgetPassword
);
router.patch(
    "/reset-Password", 
    validation(authValidation.resetPasswordSchema) , 
    authService.resetPassword
);



export default router;