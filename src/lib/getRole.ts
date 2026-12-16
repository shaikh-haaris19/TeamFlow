import { eq, and } from "drizzle-orm";
import { workSpacesMembers } from "@/db_config/schema/allSchemas";
import db from "@/db_config/connectDB";


interface GetRoleProps {
    workspaceId: string;
    userId: string;
}

const GetRole = async ({ workspaceId, userId }: GetRoleProps) => {

    // GET THE PARTICULAR WORKSPACE ASSOCIATED WITH THE USER 
    const GetParticularWorkSpace = await db.select({
        role: workSpacesMembers.role,
    })
    .from(workSpacesMembers)
    .where(
        and(
            eq(workSpacesMembers.workspaceId, workspaceId),
            eq(workSpacesMembers.userId, userId)
        )
    );

    // GET THE ROLE OF THE CURRENT USER IN THE SPECIFIED WORKSPACE
    return GetParticularWorkSpace[0];

}

export default GetRole
