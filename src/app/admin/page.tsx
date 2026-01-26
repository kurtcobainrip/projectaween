import {
    Users,
    Calendar,
    TrendingUp,
    CreditCard,
    ArrowUpRight,
    MoreHorizontal
} from "lucide-react";

export default function AdminDashboard() {
    const stats = [
        { name: "Total Bookings", value: "248", icon: Calendar, change: "+12%", color: "bg-blue-500" },
        { name: "Total Revenue", value: "RM 14,250", icon: TrendingUp, change: "+18%", color: "bg-green-500" },
        { name: "Active Clients", value: "152", icon: Users, change: "+5%", color: "bg-purple-500" },
        { name: "Pending Payments", value: "8", icon: CreditCard, change: "-3%", color: "bg-amber-500" },
    ];

    const recentBookings = [
        { id: "LWB-X9A2B", name: "Siti Nurhaliza", service: "Volume Set", date: "Jan 26, 2026", time: "14:00", status: "Paid", amount: "RM 200" },
        { id: "LWB-J8K1C", name: "Amanda Lee", service: "Classic Set", date: "Jan 26, 2026", time: "16:30", status: "Paid", amount: "RM 120" },
        { id: "LWB-M3N4D", name: "Zeti Akhtar", service: "Hybrid Set", date: "Jan 27, 2026", time: "10:00", status: "Pending", amount: "RM 160" },
        { id: "LWB-P5Q6E", name: "Michelle Tan", service: "Refill", date: "Jan 27, 2026", time: "11:30", status: "Paid", amount: "RM 80" },
    ];

    return (
        <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.name} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`${stat.color} p-3 rounded-xl text-white`}>
                                <stat.icon size={24} />
                            </div>
                            <span className="text-green-500 text-xs font-bold flex items-center gap-1">
                                {stat.change} <ArrowUpRight size={14} />
                            </span>
                        </div>
                        <p className="text-slate-500 text-sm font-medium">{stat.name}</p>
                        <h3 className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</h3>
                    </div>
                ))}
            </div>

            {/* Recent Bookings Table */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800 text-lg">Recent Bookings</h3>
                    <button className="text-accent text-sm font-bold hover:underline">View All</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                                <th className="px-6 py-4 font-semibold">Booking ID</th>
                                <th className="px-6 py-4 font-semibold">Customer</th>
                                <th className="px-6 py-4 font-semibold">Service</th>
                                <th className="px-6 py-4 font-semibold">Date & Time</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold">Amount</th>
                                <th className="px-6 py-4 font-semibold"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {recentBookings.map((booking) => (
                                <tr key={booking.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4 text-sm font-bold text-slate-800">{booking.id}</td>
                                    <td className="px-6 py-4 text-sm text-slate-600">{booking.name}</td>
                                    <td className="px-6 py-4 text-sm font-medium text-slate-600">{booking.service}</td>
                                    <td className="px-6 py-4 text-sm text-slate-500">
                                        {booking.date} <span className="block text-[10px]">{booking.time}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${booking.status === "Paid"
                                                ? "bg-green-100 text-green-600"
                                                : "bg-amber-100 text-amber-600"
                                            }`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-bold text-slate-800">{booking.amount}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 text-slate-400 hover:text-slate-600">
                                            <MoreHorizontal size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
