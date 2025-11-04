"use client";

import { cn } from "@/lib/utils";
import { LogOut, SquareChevronLeft, SquareChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NavLinksItems } from "./NavLinks";

const SideBar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <div className={cn("h-full relative")}>
      <div
        className={cn(
          "transition-all bg-secondary  h-full flex flex-col justify-between",
          isCollapsed ? "w-12" : "w-52"
        )}
      >
        <div className="flex flex-col overflow-y-auto">
          {" "}
          {/* Header */}
          <div className="py-[20px]">
            <div
              className={cn(
                "flex items-center  gap-x-2",
                isCollapsed ? "justify-center" : ""
              )}
            >
              <button
                type="button"
                aria-label="Bouton de reduction/augmentation du menu"
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="p-2 rounded bg-white text-primary rounded-mdtransition-colors duration-300 cursor-pointer"
              >
                {isCollapsed ? (
                  <SquareChevronRight className="h-5 w-5" />
                ) : (
                  <SquareChevronLeft className="h-5 w-5" />
                )}
              </button>
              {!isCollapsed && (
                <div className="flex items-center text-3xl font-bold">
                  <span className="text-4xl">W</span>
                  <sub>alogo</sub>
                </div>
              )}
            </div>
          </div>
          {/* Navigation */}
          <div className="py-4 overflow-y-auto">
            <nav className="space-y-3">
              {NavLinksItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href} className="block">
                    <button
                      className={cn(
                        "w-full flex cursor-pointer items-center text-white font-medium rounded-full transition-colors text-[16px] duration-300 px-3 py-2.5",
                        isActive
                          ? "bg-white text-primary hover:bg-hover"
                          : "hover:bg-white hover:text-primary ",
                        isCollapsed && "justify-center px-2"
                      )}
                    >
                      <item.icon
                        className={cn("h-5 w-5", !isCollapsed && "mr-3")}
                      />
                      {!isCollapsed && (
                        <span className="truncate">{item.title}</span>
                      )}
                    </button>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Logout button */}
        <div className="border-t border-white py-2">
          <button
            type="button"
            aria-label="Bouton de Déconnexion"
            className={cn(
              "w-full flex items-center text-[16px] cursor-pointer font-medium rounded-full transition-colors duration-300 px-3 py-2.5 hover:text-red-600 hover:bg-[#e44f4f2f]",
              isCollapsed && "justify-center px-2 py-3"
            )}
          >
            <LogOut className={cn("h-5 w-5", !isCollapsed && "mr-3")} />
            {!isCollapsed && <span>Déconnexion</span>}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
