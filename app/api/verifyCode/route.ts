
import dbConnect from "@/app/lib/dbConnect";
import UserModel from "@/app/model/User";
import {verifySchema} from "@/app/schemas/verifySchema"

export async function POST(request:Request){
    try{
        await dbConnect();
        const {username,verifyCode}=await request.json()
        const decodedUsername=decodeURIComponent(username);
        const otp = verifySchema.safeParse({code:verifyCode});
        if(!otp.success){
            return Response.json({
                success:false,
                message:otp.error.issues[0].message,
            },{
                status:400,
            })
        }
        const user =await UserModel.findOne({username:decodedUsername});
        if(!user){
            return Response.json({
                success:false,
                message:"user not found",
            },{
                status:404,
            })
        }
        const code =user.verifyCode;
        const expiryTime=user.verifyCodeExpiry;
        const havetime = new Date(expiryTime) > new Date();
        if(code === otp.data.code && havetime){
            user.isVerified=true;
            await user.save();
            return Response.json({
                success:true,
                message:"Account verified successfully"
            },{
                status:200,
            })
        }else if(!havetime){
            return Response.json({
                success:false,
                message:"time expired..please sign up again"
            },{
                status:400,
            })
        }else{
            return Response.json({
                success:false,
                message:"wrong verification code.."
            },{
                status:400
            })
        }
        
    }catch(error){
        console.error("Error verifying user",error);
        return Response.json({
                success:false,
                message:"user verification error"
            },{
                status:500
            })
    }
}