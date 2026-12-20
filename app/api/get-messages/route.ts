import dbConnect from "@/app/lib/dbConnect";
import UserModel from "@/app/model/User";
import { getServerSession } from "next-auth";
import mongoose from "mongoose";
import { authOptions } from "../auth/[...nextauth]/options";

export async function GET(request:Request){
    try {
        await dbConnect();
        const session=await getServerSession(authOptions);
        const user=session?.user;
        if(!user || !session){
            return Response.json({
                success:false,
                message:"not authenticated"
            },{status:401})
        }
        const userId=user?._id;
        const objId=new mongoose.Types.ObjectId(userId);
        const userWithSortedMessages=await UserModel.aggregate([
            {$match:{_id:objId}},
            {$unwind:"$message"},
            {$sort:{"message.createdAt":-1}},
            {$group:{_id:"$_id",message:{$push:"$message"}}}
        ]);

        if(userWithSortedMessages.length===0){
            return Response.json({
                success:true,
                message:"no massage yet",
            },{status:404})
        }
        const messagesSerially=userWithSortedMessages[0].message;
        return Response.json({
                success:true,
                messages:messagesSerially,
            },{status:200})
    } catch (error) {
        console.error("error getting messages");
        return Response.json({
                success:false,
                message:"error getting messages"
            },{status:500})
    }
}