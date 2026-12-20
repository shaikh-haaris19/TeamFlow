import Image from "next/image";

interface AuthLayoutProps {
    children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
    return (
        <main className="bg-neutral-100 min-h-screen flex flex-col justify-center items-center p-4">
            <Image src="/LOGO.png" alt="TeamFlow" width={160} height={60} />
            {children}
        </main>
    );
}
