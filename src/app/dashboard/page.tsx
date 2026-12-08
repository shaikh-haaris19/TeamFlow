'use client'
import { useUser } from "@clerk/nextjs";

const DashboardPage = () => {

    const { user, isLoaded, isSignedIn } = useUser();

    return (
        <div>
            {user ? user.emailAddresses[0]?.emailAddress : 'No user'}
        </div>
    )
}

export default DashboardPage
