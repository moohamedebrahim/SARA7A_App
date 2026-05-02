import nodemailer from 'nodemailer';
import { USER_EMAIL, USER_PASSWORD } from '../../../config/config.service.js';



export async function sendEmail({
    to = "",
    subject = "",
    text = "",
    html = "",
    cc = "",
    bcc = "",
    attachments = [],

}) {
    

    // Create a transporter using SMTP
 const transporter = nodemailer.createTransport({
    service : "gmail",
  auth: {
    user: USER_EMAIL,
    pass: USER_PASSWORD,
  },
 });
   // Send a message
 try {
  const info = await transporter.sendMail({
    from: ` Your Team <${USER_EMAIL}>`, // sender address
    to , // list of recipients
    subject, // subject line
    text, // plain text body
    html, // HTML body
    cc, // carbon copy
    bcc, // blind carbon copy
    attachments, // attachments
  });

  console.log("Message sent: %s", info.messageId);

 } catch (err) {
  console.error("Error while sending mail:", err);
 }

}

export const emailSubject ={
    confirmEmail : "Please Confirm Your Email",
    resetPassword : "Reset Your Password",
    welcome : "Welcome to our service",
    contactus : "Contact Us",
}