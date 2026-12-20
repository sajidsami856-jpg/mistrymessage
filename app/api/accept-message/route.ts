import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import dbConnect from "@/app/lib/dbConnect";
import UserModel from "@/app/model/User";
export async function POST(request:Request){
    await dbConnect();
    try{
        const session=await getServerSession(authOptions);
        const user=session?.user;
        if(!user){
            return Response.json({
                success:false,
                message:"user not found"
            },{
                status:401
            })
        }
        
        const userId=user._id;
        const {acceptMessages}=await request.json();
        const updatedUser = await UserModel.findByIdAndUpdate(
            userId,
            {isAcceptingMessages:acceptMessages},
            {new:true}
        )
        if(!updatedUser){
            return Response.json({
                success:false,
                message:"user not authenticated"
            },{
                status:401
            })
        }

        return Response.json({
                success:true,
                message:"Message acceptance status updated successfully"
            },{
                status:200
            })
        
    }catch(error){
        console.error("failed to update user status to accept messages")
        return Response.json({
                success:false,
                message:"failed to update user status to accept messages"
            },{
                status:500
            })
    }
}

export async function GET(request:Request){
    try{
        await dbConnect();
        const session =await getServerSession(authOptions);
        const user=session?.user;
        if(!user){
            return Response.json({
                success:false,
                message:"user not authenticated"
            },{
                status:401
            })
        }

        const userId =user._id;
        const foundUser=await UserModel.findById(userId);
        if(!foundUser){
            return Response.json({
                success:false,
                message:"user not authenticated"
            },{
                status:401
            })
        }
        
        return Response.json({
                success:true,
                isAcceptingMessages:foundUser.isAcceptingMessages,
            },{
                status:200
            })
    }catch(error){
        return Response.json({
                success:false,
                message:"error in getting message acceptance status",
            },{
                status:500
            })
    }
}