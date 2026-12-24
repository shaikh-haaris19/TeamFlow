import { redirect } from "next/navigation";

import db from "@/db/connectDB";
import { workSpaces } from "@/db/schema/workSpace";
import { workSpacesMembers } from "@/db/schema/allSchemas";
import { eq, desc } from "drizzle-orm";

import { getClerkId } from "@/lib/auth";

export default async function Home() {

    const userId = await getClerkId();

    // GET THE WORKSPACE ASSOCIATED WITH THE USER
    const workspaces = await db.select({
        workspaceId: workSpaces.workspaceId,
    })
        .from(workSpaces)
        .innerJoin(
            workSpacesMembers,
            eq(workSpaces.workspaceId, workSpacesMembers.workspaceId)
        )
        .where(eq(workSpacesMembers.userId, userId))
        .orderBy(desc(workSpacesMembers.joinedAt));

    // IF USER HAS NO WORKSPACES, REDIRECT TO CREATE WORKSPACE PAGE 
    if (workspaces.length === 0) {
        redirect("/workspaces/create");
    }

    // IF USER HAS WORKSPACES, REDIRECT TO THE RECENTLY JOINED/CREATED WORKSPACE
    redirect(`/workspaces/${workspaces[0].workspaceId}`);
}