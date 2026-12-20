// import mongoose,{Schema,Document} from "mongoose";
// // import { Content } from "next/font/google";

// export interface Message extends Document{
//     content:string;
//     createdAt:Date;
// }

// const MessageSchema:Schema<Message> = new Schema({
//     content:{
//         type:String,
//         required:true
//     },
//     createdAt:{
//         type:Date,
//         required:true,
//         default:Date.now
//     }
// })

// export interface User extends Document{
//     username:string;
//     email:string;
//     password:string;
//     verifyCode:string;
//     verifyCodeExpiry:Date;
//     isVerified:boolean;
//     isAcceptingMessages:boolean;
//     message:Message[];
// }

// const UserSchema:Schema<User> = new Schema(
//     {
//         username:{
//             type:String,
//             required:[true,"Username is required "],
//             trim:true,
//             unique:true
//         },
//         email:{
//             type:String,
//             required:[true,"Email is required"],
//             // default:Date.now,
//             unique:true,
//             match:[/.+@.+\..+/ , "Please enter a valid email address"]
//         },
//         password:{
//             type:String,
//             required:[true,"Password is required"],
//         },
//         verifyCode:{
//             type:String,
//             required:[true,"Verify code is required"],
//         },
//         verifyCodeExpiry:{
//             type:Date,
//             required:[true,"Verify code is expired"],
//         },
//         isVerified:{
//             type:Boolean,
//             default:false,
//         },
//         isAcceptingMessages:{
//             type:Boolean,
//             default:true,
//         },
//         message:[MessageSchema]
//     }
// )

// const UserModel = (mongoose.models.User as mongoose.Model<User>) || mongoose.model<User>("User",UserSchema)

// export default UserModel;
import mongoose,{Schema,Document} from "mongoose";
import dbConnect from "../lib/dbConnect";
import { date, email, success } from "zod";

export interface Message extends Document{
    content:string;
    createdAt:Date;
}

const MessageSchema :Schema<Message> = new Schema ({
    content:{
        type:String,
        required:true,
    },
    createdAt:{
        type:Date,
        required:true,
    }
})

export interface User extends Document{
    username:string;
    email:string;
    password:string;
    verifyCode:string;
    verifyCodeExpiry:Date;
    isVerified:boolean;
    isAcceptingMessages:boolean;
    message:Message[];
}

const UserSchema:Schema<User> = new Schema({
    username:{
        type:String,
        required:[true,"username is required"],
        trim:true,
        unique:true,
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:true,
        match:[/.+@.+\..+/,"please use a valid email address"]
    },
    password:{
        type:String,
        required:[true,"password is required"],

    },
    verifyCode:{
        type:String,
        required:[true,"Verify code is required"],
    },
    verifyCodeExpiry:{
        type:Date,
        required:[true,"Verify code is expired"],
    },
    isVerified:{
        type:Boolean,
        default:false,
    },
    isAcceptingMessages:{
        type:Boolean,
        default:true,
    },
    message:[MessageSchema],
})

const UserModel = (mongoose.models.User as mongoose.Model<User>) ||  mongoose.model<User>("User",UserSchema)

export default UserModel ;


// export  async function createUser(username:string,email:string){
//     await dbConnect();
//     const doesExists = await UserModel.findOne({username});
//     if(doesExists){
//         return ({success:false,message:"username already exists"});
//     }
//     const user = new UserModel ({
//         username,
//         email,
//         password:"374689376",
//         verifyCode:"39384",
//         verifyCodeExpiry:new Date(Date.now()+3600000)
//     });

//     await user.save();
//     return ({success:true,message:"id created"});

// }




























