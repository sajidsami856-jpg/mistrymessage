import { sendVerificationEmail } from "@/app/helpers/sendVerificationEmail";
import dbConnect from "@/app/lib/dbConnect";
import UserModel from "@/app/model/User";
import { signUpSchema } from "@/app/schemas/signUpSchema";
import bcrypt from "bcryptjs";
// import { verify } from "crypto";
// import { success } from "zod";

export const POST=async (request:Request)=>{
    const body = await request.json();
    const result =signUpSchema.safeParse(body);
    if(!result.success){
        return Response.json({
            success:false,
            message:result.error.issues[0].message
        },{
            status:400
        })
    }
    const {email,username,password}= result.data;
    await dbConnect();
    try{
        const isUsernameExists= await UserModel.findOne({
            username,
            isVerified:true,
        })
        if(isUsernameExists){
            return Response.json({
                success:false,
                message:"username must be unique",
            },{
                status:400
            })
        }
        const userExistsByEmail =await UserModel.findOne({email});
        const verifyCode=Math.floor(100000+ Math.random()*900000).toString();
        const verifyCodeExpiry =new Date(Date.now()+3600000);
        const hashedPassword=await bcrypt.hash(password,10);
        if(userExistsByEmail){
            if(userExistsByEmail.isVerified){
                return Response.json({
                    success:false,
                    message:"email already exists"
                },{
                    status:400,
                })
            }
            userExistsByEmail.password=hashedPassword;
            userExistsByEmail.verifyCode=verifyCode;
            userExistsByEmail.verifyCodeExpiry=verifyCodeExpiry;
            await userExistsByEmail.save();
        }else{
            const newUser=new UserModel({
                username,
                email,
                password:hashedPassword,
                verifyCode,
                verifyCodeExpiry,
                isVerified:false,
                isAcceptingMessages:true,
                message:[],
            })
            await newUser.save();
        }
        const emailOtpStatus=await sendVerificationEmail(email,username,verifyCode);
            if(emailOtpStatus.success){
                return Response.json({
                    success:true,
                    message:"verification code sent successfully"
                },{
                    status:200
                })
            }else{
                return Response.json({
                    success:false,
                    message:"failed to send verificaion email",
                },{
                    status:500,
                })
            }
    }catch(error){
        console.error("error registering user",error)
        return Response.json({
            success:false,
            message:"error registering user",
        },{
            status:500
        })
    }
}