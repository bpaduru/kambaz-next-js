"use client";
import { useEffect, useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const USERS_API = `${HTTP_SERVER}/api/users`;

type User = {
    _id: string;
    firstName: string;
    lastName: string;
    role: string;
    email: string;
};

export default function Lab6Users() {
    const [users, setUsers] = useState<User[]>([]);
    const [role, setRole] = useState("");

    const findAll = async () => {
        const response = await fetch(USERS_API);
        setUsers(await response.json());
    };

    const filterByRole = async (next: string) => {
        setRole(next);
        if (next) {
            const response = await fetch(`${USERS_API}?role=${next}`);
            setUsers(await response.json());
        } else {
            await findAll();
        }
    };

    const createUser = async () => {
        await fetch(USERS_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                firstName: "Lab6",
                lastName: `User ${Date.now()}`,
                username: `lab6user${Date.now()}`,
                password: "password123",
                role: "STUDENT",
            }),
        });
        await findAll();
    };

    useEffect(() => {
        void findAll();
    }, []);

    return (
        <div id="wd-lab6-users">
            <h3>Users</h3>
            <div className="mb-2 flex gap-2">
                <button type="button" onClick={createUser} id="wd-lab6-create-user" className="rounded bg-red-600 px-3 py-1.5 text-sm text-white">
                    + Users
                </button>
                <select
                    value={role}
                    onChange={(e) => filterByRole(e.target.value)}
                    className="rounded border border-neutral-300 px-2 py-1"
                >
                    <option value="">All Roles</option>
                    <option value="STUDENT">Students</option>
                    <option value="TA">Assistants</option>
                    <option value="FACULTY">Faculty</option>
                    <option value="ADMIN">Administrators</option>
                </select>
            </div>
            <table className="w-full max-w-xl border-collapse text-left text-sm">
                <thead>
                <tr className="border-b border-neutral-300">
                    <th className="p-2">Name</th>
                    <th className="p-2">Role</th>
                    <th className="p-2">Email</th>
                </tr>
                </thead>
                <tbody>
                {users.map((user) => (
                    <tr key={user._id} className="odd:bg-neutral-50">
                        <td className="p-2">
                            {user.firstName} {user.lastName}
                        </td>
                        <td className="p-2">{user.role}</td>
                        <td className="p-2">{user.email}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}