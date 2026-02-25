"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { getAllBookings, updateBookingStatus } from "@/app/actions/bookingActions";
import {
  DollarSign,
  Calendar,
  Users,
  CheckCircle,
  XCircle,
  Clock,
  LogOut,
  RefreshCw,
  Home,
} from "lucide-react";

export default function AdminDashboard() {
  const { user, isAdmin, logout, loading: userLoading } = useUser();
  const router = useRouter();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    activeBookings: 0,
    newUsers: 0,
  });

  useEffect(() => {
    if (!userLoading && !isAdmin) router.push("/");
  }, [isAdmin, userLoading, router]);

  useEffect(() => {
    if (isAdmin) loadBookings();
  }, [isAdmin]);

  const loadBookings = async () => {
    setLoading(true);
    const result = await getAllBookings();
    if (result.success) {
      setBookings(result.bookings);
      const totalRevenue = result.bookings
        .filter((b) => b.status === "Confirmed")
        .reduce((sum, b) => sum + b.price, 0);
      const active = result.bookings.filter(
        (b) => b.status === "Confirmed" || b.status === "Pending"
      ).length;
      const uniqueUsers = new Set(result.bookings.map((b) => b.userId?._id))
        .size;
      setStats({ totalRevenue, activeBookings: active, newUsers: uniqueUsers });
    }
    setLoading(false);
  };

  const handleStatusUpdate = async (id, status) => {
    const result = await updateBookingStatus(id, status);
    if (result.success) loadBookings();
    else alert(result.error);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Confirmed":
        return <CheckCircle className="w-4 h-4 text-emerald-400" />;
      case "Pending":
        return <Clock className="w-4 h-4 text-amber-400" />;
      case "Cancelled":
        return <XCircle className="w-4 h-4 text-red-400" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Confirmed":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
      case "Pending":
        return "bg-amber-500/20 text-amber-400 border-amber-500/30";
      case "Cancelled":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  if (userLoading || !isAdmin) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-light mb-2">Admin Dashboard</h1>
            <p className="text-gray-400">Manage bookings and monitor activity</p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={loadBookings}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-amber-600 to-amber-500 text-white hover:shadow-2xl hover:shadow-amber-500/30 transition-all duration-300 flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
            <button
              onClick={() => router.push("/")}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-gray-600 to-gray-500 text-white hover:shadow-2xl hover:shadow-gray-500/30 transition-all duration-300 flex items-center gap-2"
            >
              <Home className="w-4 h-4" />
              Home
            </button>
            <button
              onClick={logout}
              className="px-4 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 hover:text-red-300 transition-all duration-300 flex items-center gap-2 border border-red-500/30"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-500 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">Total Revenue</p>
              <p className="text-3xl font-semibold">
                ${stats.totalRevenue.toLocaleString()}
              </p>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">Active Bookings</p>
              <p className="text-3xl font-semibold">{stats.activeBookings}</p>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-600 to-amber-500 flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">Total Users</p>
              <p className="text-3xl font-semibold">{stats.newUsers}</p>
            </div>
          </div>
        </div>

        {/* Bookings table */}
        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-white/10">
            <h2 className="text-2xl font-light">All Bookings</h2>
          </div>
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
            </div>
          ) : bookings.length === 0 ? (
            <div className="p-12 text-center">
              <Calendar className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">No bookings found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="text-left py-4 px-6 text-sm font-medium text-gray-400">
                      Booking ID
                    </th>
                    <th className="text-left py-4 px-6 text-sm font-medium text-gray-400">
                      User
                    </th>
                    <th className="text-left py-4 px-6 text-sm font-medium text-gray-400">
                      Trip
                    </th>
                    <th className="text-left py-4 px-6 text-sm font-medium text-gray-400">
                      Date
                    </th>
                    <th className="text-left py-4 px-6 text-sm font-medium text-gray-400">
                      Price
                    </th>
                    <th className="text-left py-4 px-6 text-sm font-medium text-gray-400">
                      Status
                    </th>
                    <th className="text-left py-4 px-6 text-sm font-medium text-gray-400">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking) => (
                    <tr
                      key={booking._id}
                      className="border-b border-white/5 hover:bg-white/5"
                    >
                      <td className="py-4 px-6">
                        <span className="text-sm font-mono">
                          {booking._id.slice(-8)}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div>
                          <p className="text-white">
                            {booking.userId?.name || "Unknown"}
                          </p>
                          <p className="text-xs text-gray-500">
                            {booking.userId?.email || "N/A"}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div>
                          <p className="text-white">
                            {booking.origin} → {booking.destination}
                          </p>
                          <p className="text-xs text-gray-500">
                            {booking.travelType} •{" "}
                            {booking.airline || booking.hotelName}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-gray-300 text-sm">
                          {new Date(booking.departureDate).toLocaleDateString()}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-white font-medium">
                          ${booking.price}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                            booking.status
                          )}`}
                        >
                          {getStatusIcon(booking.status)} {booking.status}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex gap-2">
                          {booking.status === "Pending" && (
                            <>
                              <button
                                onClick={() =>
                                  handleStatusUpdate(booking._id, "Confirmed")
                                }
                                className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 text-sm"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() =>
                                  handleStatusUpdate(booking._id, "Cancelled")
                                }
                                className="px-3 py-1 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 text-sm"
                              >
                                Cancel
                              </button>
                            </>
                          )}
                          {booking.status === "Confirmed" && (
                            <button
                              onClick={() =>
                                handleStatusUpdate(booking._id, "Cancelled")
                              }
                              className="px-3 py-1 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 text-sm"
                            >
                              Cancel
                            </button>
                          )}
                          {booking.status === "Cancelled" && (
                            <span className="text-xs text-gray-500">
                              No actions
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}