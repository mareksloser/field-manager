import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { UserProvider } from '@/contexts/UserContext';
import AdminHeader from "@/components/admin/header";
import { ReactNode } from 'react';
import {LOGIN} from "@/helpers/constants";

interface AdminLayoutProps {
    children: ReactNode;
}

export default async function AdminLayout({ children }: AdminLayoutProps) {
    const session = await getSession();

    if (!session) {
        redirect(LOGIN);
    }


    return (
        <UserProvider user={session}>
            <div className="min-h-screen bg-gray-100">
                <AdminHeader />
                <main className="container mx-auto p-8">
                    {children}
                </main>
            </div>
        </UserProvider>
    );
}