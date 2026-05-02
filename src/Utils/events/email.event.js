import { EventEmitter } from "node:events";
import { emailSubject, sendEmail } from "../email/email.utile.js";
import { template } from "../email/generateHTML.js";

export const emailEvent = new EventEmitter();
emailEvent.on("confirmEmail", async (data)=>{
      await sendEmail({ 
    to : data.to ,
    subject : emailSubject.confirmEmail,
    html : template(data.otp , data.firstName , emailSubject.confirmEmail),
  }).catch((err)=>{
    console.log("Error Sending Confirm E-mail",err);
  });
});

emailEvent.on("forgetPassword", async (data)=>{
    await sendEmail({ 
    to : data.to ,
    subject : emailSubject.resetPassword,
    html : template(data.otp , data.firstName , emailSubject.resetPassword),
  }).catch((err)=>{
    console.log("Error Sending Confirm Password",err);
  });
});