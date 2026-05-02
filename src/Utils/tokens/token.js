import jwt from "jsonwebtoken";
import { ACCESS_EXPIRES, REFRESH_ADMIN_SECRET_KEY, REFRESH_EXPIRES, REFRESH_USER_SECRET_KEY, TOKEN_ADMIN_ACCESS_KEY, TOKEN_USER_ACCESS_KEY } from "../../../config/config.service.js";
import { RoleEnum, SignatureEnum } from "../enums/user.enum.js";
import { v4 as uuidv4 } from 'uuid';

export const generateTOken = ({
     payload ,
     secretkey,
     Options ={expiresIn : ACCESS_EXPIRES }
    }) =>{
    return jwt.sign(  payload , secretkey , Options )
}

export const verifyTOken = ({
     token,
        secretkey
    }) =>{
    return jwt.verify(  token , secretkey )
}

export const getSignature = ({ signatureLevel = SignatureEnum.user }) =>{
    let signature = { accessSignature : undefined , refreshSignature : undefined };
    switch (signatureLevel) {
        case SignatureEnum.Admin:
            signature.accessSignature = TOKEN_ADMIN_ACCESS_KEY;
            signature.refreshSignature = REFRESH_ADMIN_SECRET_KEY;
         break;
        case SignatureEnum.User:
            signature.accessSignature = TOKEN_USER_ACCESS_KEY;
            signature.refreshSignature = REFRESH_USER_SECRET_KEY;
         break;   
         default:
              signature.accessSignature = TOKEN_USER_ACCESS_KEY;
            signature.refreshSignature = REFRESH_USER_SECRET_KEY;
    }

    return signature;

}

export const getNewLoginCredentials = async ( user ) =>{
   const signature = await getSignature({ signatureLevel : user.role != RoleEnum.Admin ? SignatureEnum.User : SignatureEnum.Admin });
   const jwtid = uuidv4();
   
   const accessToken = generateTOken({ 
    payload : { id: user._id } , 
    secretkey : signature.accessSignature ,
    Options : { expiresIn : ACCESS_EXPIRES , jwtid  }
 });

    const refreshToken = generateTOken({ 
    payload : { id: user._id } , 
    secretkey : signature.refreshSignature ,
    Options : { expiresIn : REFRESH_EXPIRES , jwtid  }
 });

    return { accessToken , refreshToken };

}