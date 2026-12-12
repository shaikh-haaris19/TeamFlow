import { auth } from "@clerk/nextjs/server";    

export const getClerkId = async () => {
  
    const { userId } = await auth();

    if(!userId) {
        throw new Error("User is not authenticated");
    }

    return userId;

}

export default auth
