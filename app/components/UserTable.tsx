"use client";

import { useState } from "react";
import { User } from "../types/user";

interface Props {
  users: User[];

  setUsers: (users: User[]) => void;

  setSelectedUser: (user: User) => void;

  setViewUser: (user: User) => void;
}

export default function UserTable({
  users,
  setUsers,
  setSelectedUser,
  setViewUser,
}: Props) {
  // CURRENT PAGE
  const [page, setPage] = useState(1);

  // CONFIGURABLE PAGE SIZE
  const [pageSize, setPageSize] = useState(4);

  // PAGINATION START INDEX
  const start = (page - 1) * pageSize;

  // USERS FOR CURRENT PAGE
  const paginatedUsers = users.slice(start, start + pageSize);

  // TOTAL PAGES
  const totalPages = Math.ceil(users.length / pageSize);

  // DELETE USER
  const handleDelete = (id: number) => {
    const confirmDelete = confirm("Are you sure you want to delete this user?");

    if (!confirmDelete) return;

    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div>
      <div className="mb-4">
        <label className="mr-2 font-medium">Page Size:</label>

        <select
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));

            setPage(1);
          }}
          className="border p-2 rounded"
        >
          <option value={4}>4</option>

          <option value={6}>6</option>

          <option value={8}>8</option>
        </select>
      </div>

      {/* TABLE */}
      <table className="w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 border">Name</th>

            <th className="p-3 border">Email</th>

            <th className="p-3 border">Phone</th>

            <th className="p-3 border">Company</th>

            <th className="p-3 border">Actions</th>
          </tr>
        </thead>

        <tbody>
          {paginatedUsers.map((user) => (
            <tr key={user.id}>
              <td className="p-3 border">{user.name}</td>

              <td className="p-3 border">{user.email}</td>

              <td className="p-3 border">{user.phone}</td>

              <td className="p-3 border">{user.company}</td>

              <td className="p-3 border space-x-2">
                {/* VIEW BUTTON */}
                <button
                  onClick={() => setViewUser(user)}
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                  View
                </button>

                {/* EDIT BUTTON */}
                <button
                  onClick={() => setSelectedUser(user)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

                {/* DELETE BUTTON */}
                <button
                  onClick={() => handleDelete(user.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* PAGINATION */}
      <div className="flex items-center justify-between mt-4">
        {/* PREVIOUS */}
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Previous
        </button>

        {/* PAGE INFO */}
        <p>
          Page {page} of {totalPages}
        </p>

        {/* NEXT */}
        <button
          disabled={page === totalPages || totalPages === 0}
          onClick={() => setPage(page + 1)}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
