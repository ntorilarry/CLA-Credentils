"use client";

import {
  IoHome,
  IoPersonCircle,
  IoDocumentText,
  IoLogOut,
} from "react-icons/io5";
import { useRouter } from "next/navigation";
import { useAuth } from "@/utils/auth-context";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const { user, logout } = useAuth();
  const router = useRouter();

  const sidebarItems = [
    { icon: IoHome, label: "Dashboard", href: "/dashboard" },
    { icon: IoPersonCircle, label: "Profile", href: "/dashboard" },
    { icon: IoDocumentText, label: "Documents", href: "/dashboard" },
  ];

  const handleLogout = async () => {
    await logout();
    router.push("/auth/login");
  };

  return (
    <>
      {/* Sidebar */}
      <div
        className={`
        fixed inset-y-0 left-0 z-50 w-60 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0 lg:static lg:inset-0
      `}
      >
        <nav className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center pt-6 px-6 pb-4">
            <a href="/dashboard" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500" />
              <span className="text-gray-900 font-semibold text-lg">
                CLA Credentials
              </span>
            </a>
          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-1">
              {sidebarItems.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="flex items-center gap-x-3 py-2 px-3 text-sm text-gray-700 rounded-lg hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition-colors"
                  >
                    <item.icon className="shrink-0 size-4" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* User Info Section */}
            {user && (
              <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-xs text-gray-500 mb-1">Logged in as</p>
                <p className="text-sm font-medium text-gray-900 truncate">
                  {user.first_name} {user.last_name}
                </p>
                <p className="text-xs text-gray-500 truncate">{user.email}</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="mt-auto">
            <div className="p-4 border-t border-gray-200">
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-x-3 py-2 px-3 w-full text-sm text-gray-700 rounded-lg hover:bg-gray-100 focus:outline-none focus:bg-gray-100 transition-colors"
              >
                <IoLogOut className="shrink-0 size-4" />
                Sign Out
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
    </>
  );
}
