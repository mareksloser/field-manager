'use client';

import { useUser } from '@/contexts/UserContext';
import LogoutButton from "@/components/btn-logout";
import Link from "next/link";
import {ADMIN, ADMIN_PROFILE} from "@/helpers/constants";

export default function AdminHeader() {
    const { user } = useUser();

    return (
        <header className="bg-white shadow">
            <div className="container mx-auto px-8 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold">
                    <Link href={ADMIN}>Administrace</Link>
                </h1>

                <div className="flex items-center gap-4">
                    <div className="text-right">
                        <p className="font-semibold">
                            <Link
                              href={ADMIN_PROFILE}
                              className=""
                            >{user?.fullName}</Link>
                        </p>
                        <p className="text-sm text-gray-600">{user?.email}</p>
                    </div>

                    <LogoutButton />
                </div>
            </div>
        </header>
    );
}