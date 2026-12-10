import { Webhook } from "svix";
import db from "@/db_config/connectDB";
import { users } from "@/db_config/schema/users";
import { eq } from "drizzle-orm";

export async function POST(req: Request) {

    try {

        const webhook = new Webhook(process.env.SVIX_SECRET!);

        // READ THE REQUEST BODY AS TEXT FOR VERIFICATION TO PRESERVE THE RAW BODY
        const body = await req.text();

        // HEADERS NEEDED FOR VERIFICATION
        const headers = {
            "svix-id": req.headers.get("svix-id")!,
            "svix-timestamp": req.headers.get("svix-timestamp")!,
            "svix-signature": req.headers.get("svix-signature")!
        };

        // VERIFY THE WEBHOOK
        await webhook.verify(body, headers)

        const { type, data } = JSON.parse(body);

        switch (type) {

            case "user.created":

                // INSERT THE NEW USER INTO THE DATABASE
                await db.insert(users).values({
                    clerkId: data.id,
                    firstName: data.first_name,
                    lastName: data.last_name,
                    email: data.email_addresses[0].email_address
                });

                break;

            case "user.updated":

                // UPDATE THE USER IN THE DATABASE
                await db.update(users)
                    .set({
                        firstName: data.first_name,
                        lastName: data.last_name,
                        email: data.email_addresses[0].email_address
                    })
                    .where(eq(users.clerkId, data.id));

                break;

            case "user.deleted":

                // DELETE THE USER FROM THE DATABASE
                await db.delete(users)
                    .where(eq(users.clerkId, data.id));

                break;

            default:
                console.log("Unhandled event type:", type);

        }

        return Response.json({ success: true });

    } catch (error) {

        console.error("Error processing webhook:", error);

        return Response.json(
            { error: "Webhook verification or processing failed" },
            { status: 400 }
        );

    }

}