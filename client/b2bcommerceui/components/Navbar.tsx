'use client';
import Image from "next/image";
import Link from "next/link";
import React from "react";
import SearchBar from "./SearchBar";
import { Bell, Home, ShoppingCart, ShoppingCartIcon } from "lucide-react";
import { User, LogOut } from "lucide-react";
import ShoopingCartIcon from "./ShoopingCartIcon";
import { useAuth } from "@/app/context/AuthContext";
import { useRouter } from "next/navigation";
import AdminNavBar from "./admin/AdminNavBar";

const Navbar = () => {
  const { accessToken, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/signin");
  };

  

  return (
    <div className="flex items-center justify-between border-b border-gray-200 pb-4">
      {/* {Left} */}
      <nav>
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="B2B Commerce"
            width={6}
            height={6}
            className="w-6 md:w-9 h-9"
          />
          <p className="text-md font-medium">B2B Commerce</p>
        </Link>
      </nav>
      {/* { Right} */}
      <div className="flex items-center gap-6">
        <AdminNavBar/>
        <SearchBar />
        <Link href="/">
          <Home className="w-6 h-6 text-gray-600"></Home>
        </Link>
        <Bell className="w-6 h-6 text-gray-600" />
        <ShoopingCartIcon />
        {/* <Link href="/signin">Sign In</Link> */}
        <div className="flex items-center gap-6">
          {accessToken ? (
            <>
              {/* Profile */}
              <Link
                href="/userprofile"
                className="flex items-center gap-2 hover:text-gray-300"
              >
                <User size={20} />
              </Link>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 hover:text-red-400 active:scale-95"
              >
                <LogOut size={20} />
              </button>
            </>
          ) : (
            <>
              <Link href="/signin" className="hover:text-gray-300">
                Sign In
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
