import SeachBar from "@/components/SeachBar";
import ShoppingCartIcon from "@/components/ShoppingCartIcon";
import { Bell, Home } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <nav className="w-full flex items-center justify-between border-b border-gray -200 pb-4">
      {/* LEFT */}
      <Link href="/" className="flex items-center gap-2">
        <Image
          src="/logo.png"
          alt="Duke Shop"
          width={36}
          height={36}
          className="w-6 h-6 md:w-9 md:h-9"
        />
        <p className="hidden md:block text-md font-medium tracking-wider">
          DUKEY
        </p>
      </Link>
      {/* RIGHT */}
      <div className="flex items-center gap-6">
        <SeachBar />
        <Link href="/">
          <Home className="w-4 h-4 text-gray-600" />
        </Link>
        <Bell className="w-4 h-4 text-gray-600" />
        <ShoppingCartIcon />
        <Link href="/login">Sign in</Link>
      </div>
    </nav>
  );
};

export default Navbar;
