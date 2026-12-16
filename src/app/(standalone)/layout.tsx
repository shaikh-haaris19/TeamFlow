import Link from "next/link";
import Image from "next/image";
import { UserButton } from "@clerk/nextjs";

interface CreateWorkspacesProps {
    children: React.ReactNode;
}

export default function RootLayout({ children }: CreateWorkspacesProps) {
    return (
        <main className="bg-neutral-100 min-h-screen">
            <div className="mx-auto max-w-screen-2xl p-4">

                <nav className="flex items-center justify-between h-18">

                    <Link href="/">
                        <Image src="/LOGO.png" alt="Logo" height={60} width={200} />
                    </Link>

                    <UserButton
                        appearance={{
                            elements: {
                                userButtonAvatarBox: { width: 40, height: 40 },
                                avatarBox: { width: 40, height: 40 },
                            },
                        }}
                    />
                    
                </nav>

                <div className="flex flex-col items-center justify-center py-4">
                    {children}
                </div>

            </div>
        </main>
    );
}
