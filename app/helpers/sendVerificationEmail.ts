import { resend } from "@/app/lib/resend";
import VerificationEmail from "@/emails/VerificationsEmail";
import {ApiResponse} from "@/app/types/ApiResponse";
export async function sendVerificationEmail(
    email:string,
    username:string,
    verifyCode:string
):Promise<ApiResponse>{
    try{
        await resend.emails.send({
            from: 'onboarding@resend.dev',
            to: email,
            subject: 'Mistry Message | Verification Code',
            react: VerificationEmail({ username, otp: verifyCode }),
        });
        return {success:true,message:"verification email send successfully"}
    
    } catch(emailErr){
        console.error("error sending verification email",emailErr)
        return {success:false,message:"failed to send verification email"}
    }
}