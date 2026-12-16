import { auth } from "@clerk/nextjs/server";   
import { redirect } from "next/navigation"; 

export const getClerkId = async () => {
  
    const { userId } = await auth();

    if(!userId) {
        redirect("/sign-in");
    }

    return userId;

}

export default auth
