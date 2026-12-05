import dbConnect from "@/app/lib/dbConnect"
import UserModel from "@/app/model/User"
import bcrypt from "bcryptjs"
import { sendVerificationEmail } from "@/app/helpers/sendVerificationEmail"
// import { success } from "zod";
// import { verify } from "crypto";

export async function POST(request : Request){
    await dbConnect();
    try{
        const {username,email,password}=await request.json()
        const existingUserVerifiedByUsername= await UserModel.findOne({
            username,
            isVerified:true,
        })
        if(existingUserVerifiedByUsername){
            return Response.json({
                success:false,
                message:"username already exists"
            },{
                status:400
            })
        }

        const existingUserByEmail=await UserModel.findOne({email})
        const verifyCode = Math.floor(10000+Math.random()*900).toString()
        if(existingUserByEmail){
            if(existingUserByEmail.isVerified){
                return Response.json({
                    success:false,
                    message:"email already exists"
                },{status:400})
            }else{
                const hashedPassword=await bcrypt.hash(password,10)
                existingUserByEmail.password=hashedPassword;
                existingUserByEmail.verifyCode=verifyCode;
                existingUserByEmail.verifyCodeExpiry=new Date(Date.now()+3600000)
                await existingUserByEmail.save();
            } 
        }else{
            const hashedPassword=await bcrypt.hash(password,10)
            Response.json({success:true})
            const expiryDate =new Date();
            expiryDate.setHours(expiryDate.getHours()+1)
            const newUser=new UserModel({
                username,
                email,
                password:hashedPassword,
                verifyCode,
                verifyCodeExpiry:expiryDate,
                isVerified:false,
                isAcceptingMessage:true,
                message:[],
            })
            await newUser.save()
        }

        //send verification email
        const emailResponse=await sendVerificationEmail(
                email,
                username,
                verifyCode
        )
        if(emailResponse.success){
            return Response.json({
                success:true,
                message:"user registered successfully.please verify your email"
            },{status:500})
        }else{
            return {status:201}
        }
        return Response.json({
            success:false,
            message:emailResponse.message,
        },{status:500})

    }catch(error){
        console.error("Error registering user",error);
        return Response.json({
            success:false,
            message:"Error registering user",
        },
        {
            status:500
        }
    )
    }
}