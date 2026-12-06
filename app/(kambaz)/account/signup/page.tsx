"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as client from "../client";
import { useAccountContext } from "../AccountContext";

export default function Signup() {
    const [user, setUser] = useState({ username: "", password: "", role: "STUDENT" });
    const { setCurrentUser } = useAccountContext();
    const router = useRouter();

    const signup = async () => {
        if (!user.username || !user.password) return;
        try {
            const current = await client.signup(user);
            setCurrentUser(current);
            router.push("/account/profile");
        } catch {
            /* username already taken */
        }
    };

    return (
        <div id="wd-signup-screen" className="max-w-sm">
            <h3 className="mb-3 text-xl font-semibold">Sign up</h3>
            <input
                id="wd-username"
                placeholder="username"
                className="mb-2 w-full rounded border border-gray-300 p-2"
                value={user.username}
                onChange={(e) => setUser({ ...user, username: e.target.value })}
            />
            <input
                id="wd-password"
                placeholder="password"
                type="password"
                className="mb-2 w-full rounded border border-gray-300 p-2"
                value={user.password}
                onChange={(e) => setUser({ ...user, password: e.target.value })}
            />
            <label htmlFor="wd-role" className="mb-1 block text-sm font-medium">
                I am a
            </label>
            <select
                id="wd-role"
                className="mb-3 w-full rounded border border-gray-300 p-2"
                value={user.role}
                onChange={(e) => setUser({ ...user, role: e.target.value })}
            >
                <option value="STUDENT">Student</option>
                <option value="FACULTY">Faculty</option>
            </select>
            <button type="button" onClick={signup} id="wd-signup-btn" className="block w-full rounded bg-red-700 p-2 text-center text-white">
                Sign up
            </button>
            <Link href="/account/signin" id="wd-signin-link" className="mt-2 block text-center text-sm text-red-700 no-underline">
                Sign in
            </Link>
        </div>
    );
}