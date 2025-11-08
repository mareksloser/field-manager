export default function DashboardPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-gray-600 text-sm font-medium">Total Users</h3>
                    <p className="text-3xl font-bold mt-2">1,234</p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-gray-600 text-sm font-medium">Active Sessions</h3>
                    <p className="text-3xl font-bold mt-2">89</p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-gray-600 text-sm font-medium">Revenue</h3>
                    <p className="text-3xl font-bold mt-2">$12,345</p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="text-gray-600 text-sm font-medium">Growth</h3>
                    <p className="text-3xl font-bold mt-2">+23%</p>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
                <p className="text-gray-600">Activity data will appear here...</p>
            </div>
        </div>
    );
}