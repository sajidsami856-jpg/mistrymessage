
import UserModel, { Message } from "@/app/model/User";
import dbConnect from "@/app/lib/dbConnect";
export async function POST(request:Request){
    try{
        await dbConnect();
        const {username,content}=await request.json();
        const user=await UserModel.findOne({username});
        if(!user){
            return Response.json({
                success:false,
                message:"user not found"
            },{
                status:404
            })
        }
        if(!user.isAcceptingMessages){
            return Response.json({
                success:false,
                message:"user is not accepting any messages"
            },{
                status:400
            })
        }

        const newMessage={content , createdAt:new Date()}
        user.message.push(newMessage as Message);
        await user.save();
        return Response.json({
            success:true,
            message:"message send successfully"
        },{
            status:200
        })
    }catch(error){
        console.error('error sending message',error);
        return Response.json({
                success:false,
                message:"error sending message"
            },{
                status:500
            })
    }
}