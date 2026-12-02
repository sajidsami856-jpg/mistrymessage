import {Message} from "@/app/model/User";
import { no } from "zod/locales";
export interface ApiResponse{
    success:boolean;
    message:string;
    isAcceptingMessages?:boolean;
    messages?:Array<Message>
}


