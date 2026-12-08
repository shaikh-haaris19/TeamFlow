import Image from "next/image";

interface AuthLayoutProps {
    children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
    return (
        <main className="bg-neutral-100 min-h-screen flex flex-col justify-center items-center">
            <Image src="/LOGO.png" alt="TeamFlow" width={200} height={25} />
            {children}
        </main>
    );
}
