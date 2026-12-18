import dbConnect from "@/app/lib/dbConnect";
import bcrypt from "bcryptjs";
import { NextAuthOptions } from "next-auth";
import CredentialsProviders from "next-auth/providers/credentials";
import UserModel from "@/app/model/User";
export const authOptions:NextAuthOptions={
    providers:[
        CredentialsProviders({
            id:"credentials",
            name:"Credentials",
            credentials:{
                identifier:{label:"username or email",type:"text"},
                password:{label:"password",type:"password"}
            },
            async authorize(credentials): Promise<any>{
                if(!credentials?.identifier || !credentials.password){
                    throw new Error("enter email and pass");
                };
                await dbConnect();
                const user=await UserModel.findOne({
                    $or:[
                        {username:credentials.identifier},
                        {email:credentials.identifier}
                    ]
                }) 
                if(!user){
                    throw new Error("invalid email pass");
                };
                if(!user.isVerified){
                    throw new Error("please verify");
                };
                const isPassTrue=await bcrypt.compare(credentials.password,user.password)
                if(!isPassTrue){
                    throw new Error("wrong pass");
                }
                return user;
            }
        })
    ],
    callbacks:{
        async jwt ({token,user}){
            if(user){
                token._id=user.id.toString();
                token.username=user.username;
                token.isVerified=user.isVerified;
                token.isAcceptingMessages=user.isAcceptingMessages;    
            }
            return token;
        },
        async session({token,session}){
            if(token){
                session.user._id=token._id;
                session.user.username=token.username;
                session.user.isVerified=token.isVerified;
                session.user.isAcceptingMessages=token.isAcceptingMessages;
            }
            return session;
        }
    },
    pages:{
        signIn:"/sign-in"
    },
    session:{
        strategy:"jwt",
    },
    secret:process.env.NEXTAUTH_SECRET,
    
}