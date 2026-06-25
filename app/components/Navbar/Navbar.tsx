'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import {
  LuLayoutDashboard,
  LuFactory,
  LuShoppingBasket,
  LuPackage,
  LuShoppingCart
} from "react-icons/lu";

import { FaReceipt, FaWallet } from "react-icons/fa";
import { TbReport } from "react-icons/tb";
import { CgProfile } from "react-icons/cg";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoIosLogOut, IoMdClose } from "react-icons/io";
import Title from "../text/Title";
import { logout } from "@/app/actions/auth";

export default function Navbar({
  user,
}: {
  user: { id: number; name: string; role: string } | null;
}) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", href: "/", icon: LuLayoutDashboard },
    { name: "Производство", href: "/production", icon: LuFactory },
    { name: "Закупка сырья", href: "/purchases", icon: LuShoppingBasket },
    { name: "Склад", href: "/material", icon: LuPackage },
    { name: "Продажа", href: "/productSales", icon: LuShoppingCart },
    { name: "Рецептура", href: "/receipt", icon: FaReceipt },
    { name: "Бюджет", href: "/budget", icon: FaWallet },
  ];

  async function handleLogout() {
    await logout();
  }

  if (!user) return null;

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed top-4 left-4 z-60 p-2 rounded-md bg-[#1A365D] text-white lg:hidden"
        >
          <RxHamburgerMenu size={24} />
        </button>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <nav
        className={`
          fixed top-0 left-0 z-50
          h-screen w-64
          bg-[#1A365D]
          text-white
          flex flex-col justify-between
          p-4
          shadow-xl
          transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >

        <div>
          <div className="flex items-center justify-between">
            <Title className="text-2xl">
              Foundation
            </Title>

            <button onClick={() => setIsOpen(false)} className="lg:hidden">
              <IoMdClose size={24} />
            </button>
          </div>

          <ul className="space-y-2 mt-8">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`
                      flex items-center gap-3 p-3 rounded-lg
                      transition-all duration-200
                      ${
                        isActive
                          ? "bg-[#3182CE] text-white"
                          : "text-gray-400 hover:bg-[#2c4e75] hover:text-white"
                      }
                    `}
                  >
                    <item.icon size={20} />
                    <span>{item.name}</span>
                  </Link>
                </li>
              );
            })}

            {user.role === "Admin" && (
              <li>
                <Link
                  href="/report"
                  onClick={() => setIsOpen(false)}
                  className={`
                    flex items-center gap-3 p-3 rounded-lg
                    transition-all duration-200
                    ${
                      pathname === "/report"
                        ? "bg-[#3182CE] text-white"
                        : "text-gray-400 hover:bg-[#2c4e75] hover:text-white"
                    }
                  `}
                >
                  <TbReport size={20} />
                  <span>Отчет</span>
                </Link>
              </li>
            )}
          </ul>
        </div>

        <div className="border-t border-[#2c4e75] pt-4">
          <div className="flex items-center gap-3">
            <CgProfile size={30} />

            <div className="overflow-hidden">
              <span className="block truncate">
                {user.name}
              </span>

              <span className="text-sm text-gray-400 block truncate">
                {user.role}
              </span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 mt-4 text-gray-300 hover:text-white"
          >
            <IoIosLogOut size={20} />
            <span>Выход</span>
          </button>
        </div>
      </nav>
    </>
  );
}