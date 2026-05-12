"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { User } from "../types/user";

interface Props {
  onSubmit: (user: User) => void;

  selectedUser?: User | null;
}

export default function UserForm({ onSubmit, selectedUser }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<User>();

  // EDIT  
  useEffect(() => {
    if (selectedUser) {
      setValue("id", selectedUser.id);

      setValue("name", selectedUser.name);

      setValue("email", selectedUser.email);

      setValue("phone", selectedUser.phone);

      setValue("company", selectedUser.company);
    }
  }, [selectedUser, setValue]);

  const submit = (data: User) => {
    onSubmit(data);

    reset();
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4 mb-6">
      {/* NAME */}
      <div>
        <input
          placeholder="Name"
          {...register("name", {
            required: "Name is required",
          })}
          className="border p-2 w-full"
        />

        {errors.name && (
          <p className="text-red-500 text-sm">{errors.name.message}</p>
        )}
      </div>

      {/* EMAIL */}
      <div>
        <input
          placeholder="Email"
          {...register("email", {
            required: "Email is required",
          })}
          className="border p-2 w-full"
        />

        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}
      </div>

      {/* PHONE */}
      <input
        placeholder="Phone"
        {...register("phone")}
        className="border p-2 w-full"
      />

      {/* COMPANY */}
      <input
        placeholder="Company"
        {...register("company")}
        className="border p-2 w-full"
      />

      <button className="bg-green-600 text-white px-4 py-2 rounded">
        {selectedUser ? "Update User" : "Add User"}
      </button>
    </form>
  );
}
