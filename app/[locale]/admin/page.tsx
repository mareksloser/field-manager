'use client';

import Link from 'next/link';
import {useUser} from "@/contexts/UserContext";

export default function AdminPage() {
    const { user } = useUser();

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Welcome to Admin Panel</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link
                    href="/admin/dashboard"
                    className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition"
                >
                    <h3 className="text-lg font-semibold mb-2">Dashboard</h3>
                    <p className="text-gray-600">View analytics and metrics</p>
                </Link>

                <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer">
                    <h3 className="text-lg font-semibold mb-2">Users</h3>
                    <p className="text-gray-600">Manage user accounts</p>
                </div>

                <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer">
                    <h3 className="text-lg font-semibold mb-2">Settings</h3>
                    <p className="text-gray-600">Configure system settings</p>
                </div>
            </div>
        </div>
    );
}