"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useLoginMutation } from "@/services/auth-service";
import { useAuth } from "@/utils/auth-context";
import { LoginRequest } from "@/models/request/auth-request";
import Loader from "@/components/loader";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const [formData, setFormData] = useState<LoginRequest>({
    email: "",
    password: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const [userLogIn, { isLoading }] = useLoginMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await userLogIn(formData).unwrap();
      const { data } = response;

      // Extract user data (excluding access_token)
      const user = {
        id: data.id,
        first_name: data.first_name,
        last_name: data.last_name,
        email: data.email,
        university: data.university,
        user_type: data.user_type,
        completed_onboarding: data.completed_onboarding,
      };

      login(user, data.access_token);
      router.push("/dashboard");
    } catch (error: any) {
      console.error("Login failed:", error);
      // RTK Query error structure: error.data contains the API error response
      const errorMessage =
        error?.data?.message ||
        error?.data?.error ||
        error?.message ||
        "Login failed. Please try again.";
      toast.error(errorMessage);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-2xl font-bold mb-1">Sign In</h2>
        <p className="text-sm text-gray-500 mb-6">
          Enter your credentials to access your account
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              name="email"
              type="email"
              onChange={handleInputChange}
              required
              disabled={isLoading}
              className="w-full px-3 py-2.5 border border-gray-400 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="relative">
            <label
              htmlFor="password"
              className="block text-sm font-medium mb-1"
            >
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              onChange={handleInputChange}
              required
              disabled={isLoading}
              className="w-full px-3 py-2.5 border border-gray-400 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {showPassword ? (
              <FiEyeOff
                className="absolute end-2.5 bottom-[0.95rem] text-gray-600 text-lg"
                onClick={() => setShowPassword(!showPassword)}
              />
            ) : (
              <FiEye
                className="absolute end-2.5 bottom-[0.95rem] text-gray-600 text-lg"
                onClick={() => setShowPassword(!showPassword)}
              />
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gray-800 text-white py-2 px-4 rounded hover:bg-gray-900 transition disabled:opacity-50"
          >
            {isLoading ? <Loader /> : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
