import { customAlphabet } from "nanoid";

export function genereateOTP(){
 return customAlphabet("0123456789", 6) ();

}