import UserModel from "@/app/model/User";
import dbConnect from "@/app/lib/dbConnect";
import {z} from "zod"
import {usernameValidation} from "@/app/schemas/signUpSchema"

const UsernameQuerySchema=z.object({
    username:usernameValidation,
})
export async function GET(request:Request){
    await dbConnect();
    try{
        const Params=new URL(request.url);
        const {searchParams}= Params;
        const queryParams={
            username:searchParams.get("username")
        }
        const result =UsernameQuerySchema.safeParse(queryParams);
        // console.log(result);
        if(!result.success){
            const usernameError=result.error.issues[0].message;
            return Response.json({
                success:false,
                message:usernameError,
            },{
                status:400,
            })   
        }
        // console.log(result.data);
        const {username}=result.data;
        const UsernameUnique=await UserModel.findOne({username:username,isVerified:true});
        if(UsernameUnique){
            return Response.json({
                success:false,
                message:"username isn't unique",
            },{status:400})
        }else{
            return Response.json({
                success:true,
                message:"username is unique",
            },{status:200})
        }

    }catch(error){
        console.error("error checking username",error);
        return Response.json(
            {
                success:false,
                message:"error checking username",
            },{
                status:500,
            }
        )
    }
}