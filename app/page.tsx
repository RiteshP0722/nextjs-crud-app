"use client";

import { useEffect, useState } from "react";
import { User } from "./types/user";
import UserForm from "./components/UserForm";
import UserTable from "./components/UserTable";
// import usersData from "./data/users.json";

import axios from "axios";

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // EDIT USER
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // VIEW USER
  const [viewUser, setViewUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const storedUsers = localStorage.getItem("users");

        // If localStorage exists
        if (storedUsers) {
          setUsers(JSON.parse(storedUsers));
        } else {
          // Fetch JSON first time
          const response = await axios.get("/users.json");

          setUsers(response.data);

          localStorage.setItem("users", JSON.stringify(response.data));  // abject to string conversion (JSON.stringify)
        }
      } catch (error) {
        console.log("Error fetching users", error);

        setError("Failed to fetch users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    if (users.length > 0) {
      localStorage.setItem("users", JSON.stringify(users));
    }
  }, [users]);

  // ADD USER
  const addUser = (newUser: User) => {
    setUsers((prev) => [
      {
        ...newUser,     //Spread Operator(...)  - newUser ki saari properties copy
        id: Date.now(),
      },
      ...prev,
    ]);
  };

  // UPDATE USER
  const updateUser = (updatedUser: User) => {
    setUsers((prev) =>
      prev.map((user) => (user.id === updatedUser.id ? updatedUser : user)),
    );

    setSelectedUser(null);
  };

  // FORM SUBMIT
  const handleSubmit = (user: User) => {
    if (selectedUser) {
      updateUser(user);
    } else {
      addUser(user);
    }
  };

  if (loading) return <p>Loading...</p>;

  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-5">User Management</h1>

      {/* FORM */}
      <UserForm onSubmit={handleSubmit} selectedUser={selectedUser} />

      {/* TABLE */}
      <UserTable
        users={users}
        setUsers={setUsers}
        setSelectedUser={setSelectedUser}
        setViewUser={setViewUser}
      />

      {/* VIEW MODAL */}
      {viewUser && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-96">
            <h2 className="text-3xl font-bold mb-4">User Details</h2>

            <p className="mb-2">
              <strong>Name:</strong> {viewUser.name}
            </p>

            <p className="mb-2">
              <strong>Email:</strong> {viewUser.email}
            </p>

            <p className="mb-2">
              <strong>Phone:</strong> {viewUser.phone}
            </p>

            <p className="mb-4">
              <strong>Company:</strong> {viewUser.company}
            </p>

            <button
              onClick={() => setViewUser(null)}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
