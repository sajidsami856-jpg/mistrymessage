"use client"
import {useState} from "react";
import { signIn } from "next-auth/react";
export default function SignInPage(){
  const [identifier,setIdentifier]=useState("");
  const [password,setPassword]=useState("");
  const handleSignIn=async ()=>{
    const result =await signIn("credentials",{redirect:false,identifier:identifier,password:password});
    console.log(result);
  }
  return (
    <div>
      <input type="text" placeholder="enter your email or username" value={identifier} onChange={val=>setIdentifier(val.target.value)}/>
      <input type="password" placeholder="enter password " value={password} onChange={(val)=>setPassword(val.target.value)} />
      <button onClick={handleSignIn}>log in</button>
    </div>
  )

}
// import { useSession, signIn, signOut } from "next-auth/react"

// export default function Component() {
//   const { data: session } = useSession()
//   if (session) {
//     return (
//       <>
//         Signed in as {session.user.email} <br />
//         <button onClick={() => signOut()}>Sign out</button>
//       </>
//     )
//   }
//   return (
//     <>
//       Not signed in <br />
//       <button onClick={() => signIn()}>Sign in</button>
//     </>
//   )
// }
