'use client';

import {useUser} from "@/contexts/UserContext";

export default function ProfilePage() {
    const { user } = useUser();

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Vítejte - {user?.fullName}</h1>

            <div className="bg-white rounded-lg shadow p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">Uživatelské informace</h2>
                <dl className="grid grid-cols-2 gap-4">
                    <dt className="font-medium text-gray-600">Jméno:</dt>
                    <dd>{user?.fullName}</dd>

                    <dt className="font-medium text-gray-600">E-mail:</dt>
                    <dd>{user?.email}</dd>

                    <dt className="font-medium text-gray-600">Role:</dt>
                    <dd>{user?.role || 'žádná'}</dd>
                </dl>
            </div>
        </div>
    );
}