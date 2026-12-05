import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import dbConnect from "@/app/lib/dbConnect";
import UserModel from "@/app/model/User";
// import Credentials from "next-auth/providers/credentials";

// export const authOptions:NextAuthOptions={
//     providers:[
//         CredentialsProvider({
//             id:"credentials",
//             name:"Credentials",
//             credentials:{
//                 email: { label: "email", type: "text" },
//                 password: { label: "Password", type: "password" }
//             },
//             async authorize(credentials:any):Promise<any>{
//                 await dbConnect();
//                 try{
//                     const user=await UserModel.findOne({
//                         $or:[
//                             {email:credentials.identifier},
//                             {username:credentials.identifier}
//                         ]
//                     })
//                     if(!user){
//                         throw new Error('No user found with this email')
//                     }

//                     if(!user.isVerified){
//                         throw new Error("please verify your account first before login")
//                     }
//                     const isPasswordCurrect=await bcrypt.compare(credentials.password,user.password)

//                     if (isPasswordCurrect){
//                         return user
//                     }else{
//                         throw new Error("entered incurrect password");
//                     }
//                 }catch(err:any){
//                     throw new Error(err)
//                 }
//             }
//           })
//     ],
//     callbacks:{
//         async jwt({ token, user }) {
//             if(user){
//                 token._id =user._id?.toString()  
//                 token.isVerified=user.isVerified
//                 token.isAcceptingMessages=user.isAcceptingMessages
//                 token.username=user.username
//             }
//             return token
//         },
//         async session({ session, token }) {
//             if(token){
//                 session.user._id=token._id
//                 session.user.isVerified=token.isVerified
//                 session.user.isAcceptingMessages=token.isAcceptingMessages
//                 session.user.username=token.username
//             }
//             return session
//         },
//     },
//     pages:{
//         signIn:"/sign-in"
//     },
//     session:{
//         strategy:"jwt",
//     },
//     secret:process.env.NEXTAUTH_SECRET,
// }

export const authOptions:NextAuthOptions={
    providers:[
        CredentialsProvider({
            id:"credentials",
            name:"Credentials",
            credentials:{
                identifier:{label:"email or username",type:"text"},
                password:{label:"Password",type:"password"}
            },
            async authorize(credentials:any):Promise<any>{
                await dbConnect();
                try{
                    const user=await UserModel.findOne({
                        $or:[
                            {email:credentials.identifier},
                            {username:credentials.identifier}
                        ]
                    })
                    if(!user){
                        throw new Error("No user found with this email or username");
                    }
                    if(!user.isVerified){
                        throw new Error("you are not verified");
                    }
                    const isPasswordCorrect=await bcrypt.compare(credentials.password,user.password)
                    if(isPasswordCorrect){
                        return user;
                    }else{
                        throw new Error("password wrong")
                    }
                }
                catch(err:any){
                    throw new Error(err);
                }
            }
        })
    ]
}