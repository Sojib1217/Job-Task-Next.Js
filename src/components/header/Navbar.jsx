"use client";
import Link from "next/link";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";


export default function Navbar() {
    const router = useRouter();
    const [isLoggedIn, setIsLoggedIn] = useState(false);


    useEffect(() => {
        const token = Cookies.get("token");

        if (!!token !== isLoggedIn) {
            setIsLoggedIn(!!token);
        }
    }, [isLoggedIn]);


    const handleLogout = () => {
        Cookies.remove("token");
        router.push("/");
    };


    return (
        <nav className="flex justify-between items-center px-6 py-4 bg-black text-white">
            <Link href="/" className="text-xl font-bold">
                📱 MobileStore
            </Link>


            <div className="flex gap-6 items-center">
                <Link className="hover:text-amber-400" href="/">Home</Link>
                <Link className="hover:text-amber-400" href="/items">Mobiles</Link>
                <Link className="hover:text-amber-400" href="/add-item">Add Item</Link>
            </div>


            <div className="flex gap-4 items-center">
                <Link
                    href="/login"
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    Login
                </Link>
                <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-4 py-2 rounded"
                >
                    Logout
                </button>





            </div>
        </nav>
    );
}