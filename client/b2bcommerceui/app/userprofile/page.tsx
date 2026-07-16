"use client";

import { useEffect, useState } from "react";
import { useApi } from "@/lib/useApi";
import { useAuth } from "@/app/context/AuthContext";
import { useRouter } from "next/navigation";
import { useProtectedApi } from "@/lib/api/protectedApi";

const ProfilePage = () => {
  const { apiFetch } = useApi();
  const { accessToken, loading } = useAuth();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const { protectedGet } = useProtectedApi();

  useEffect(() => {
    if (!loading && !accessToken) {
      router.push("/signin");
    }
  }, [loading, accessToken]);

  useEffect(() => {
    const getProfile = async () => {
      const res = await protectedGet("/user/profile");
      const data = await res.data;
      setUser(data);
    };

    if (accessToken) getProfile();
  }, [accessToken]);

  if (loading) return <div>Loading...</div>;
  if (!user) return null;

  return (
    <div className="mt-12 flex items-center justify-center ">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Profile</h1>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 mb-6"></div>

        {/* Profile Info */}
        <div className="space-y-4">
          <div className="flex justify-between">
            <span className="text-gray-500 text-sm">First Name</span>
            <span className="text-gray-800 font-medium">{user.fname}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500 text-sm">Last Name</span>
            <span className="text-gray-800 font-medium">{user.lname}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500 text-sm">Email</span>
            <span className="text-gray-800 font-medium break-all">
              {user.email}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500 text-sm">Phone</span>
            <span className="text-gray-800 font-medium">{user.phone}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500 text-sm">Address</span>
            <span className="text-gray-800 font-medium text-right">
              {user.address}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500 text-sm">City</span>
            <span className="text-gray-800 font-medium">{user.city}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
