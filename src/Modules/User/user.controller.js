import { Router } from "express";
import * as userService from "./user.service.js"
import { authentication, authorization } from "../../Middlewares/auth.middleware.js";
import { RoleEnum, TokenTypeEnum } from "../../Utils/enums/user.enum.js";
import { fileValidation, localFileUpload } from "../../Utils/multer/local.multer.js";
import { validation } from "../../Middlewares/validation.middleware.js";
import * as userValidation from "./user.validation.js";
const router = Router();

router.get(
    "/", 
    authentication({tokenType: TokenTypeEnum.Access}) , 
    authorization({ accessRoles : [ RoleEnum.User ] }) ,
    userService.getprofile
);

router.patch(
    "/update-profile-pic", 
    authentication({tokenType: TokenTypeEnum.Access}) , 
    authorization({ accessRoles : [ RoleEnum.User ] }) ,
    localFileUpload({ 
        customPath: "User", 
        validation: [...fileValidation.images],
    }).single("attachments") , 
    validation(userValidation.updateProfilePicSchema),
userService.updateProfilepic,
);


router.patch(
    "/update-cover-pic", 
    authentication({tokenType: TokenTypeEnum.Access}) , 
    authorization({ accessRoles : [ RoleEnum.User ] }) ,
    localFileUpload({ 
        customPath: "User", 
        validation: [...fileValidation.images],
    }).array("attachments" , 5) , 
    validation(userValidation.coverImagesValidation),

userService.updateCoverpic,
);


router.patch(
    "/update-password",
    authentication({tokenType: TokenTypeEnum.Access}) , 
    authorization({ accessRoles : [ RoleEnum.User , RoleEnum.Admin ] }) ,
    validation(userValidation.updatePasswordSchima),
    userService.updatePassword,
);

router.delete(
    "{/:userId}/freeze-account",
    authentication({tokenType: TokenTypeEnum.Access}) , 
    authorization({ accessRoles : [ RoleEnum.User , RoleEnum.Admin ] }) ,
    validation(userValidation.freezeAccountSchima),
    userService.freezeAccount,
);
router.patch(
    "/:userId/restore-account",
    authentication({tokenType: TokenTypeEnum.Access}) , 
    authorization({ accessRoles : [ RoleEnum.Admin ] }) ,
    validation(userValidation.restoreAccountSchima),
    userService.restoreAccount,
);
router.delete(
    "/:userId/hard-delete",
    authentication({tokenType: TokenTypeEnum.Access}) , 
    authorization({ accessRoles : [ RoleEnum.Admin ] }) ,
    validation(userValidation.hardDeleteAccountSchima),
    userService.haedDeleteAccount,
);


export default router;