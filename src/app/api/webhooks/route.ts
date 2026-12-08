import { Webhook } from "svix";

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

        const { type, data } = await req.json();

        switch (type) {

            case "user.created":
                console.log("User created:", data);
                break;

            case "user.updated":
                console.log("User updated:", data);
                break;

            case "user.deleted":
                console.log("User deleted:", data);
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