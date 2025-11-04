"use client";
import React, { useState } from "react";
import { NavUser } from "./NavUser";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Bell, MessageCircle, SearchIcon } from "lucide-react";
import Link from "next/link";
import { IconX } from "@tabler/icons-react";

const Header = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const clearSearchQuery = () => {
    setSearchQuery("");
  };
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };
  const user = {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  };
  return (
    <div className="w-full flex items-center justify-between">
      <div className="flex items-center gap-x-4">
        <InputGroup className="bg-white w-lg h-10 rounded-full relative">
          {searchQuery.length > 0 && (
            <div
              onClick={clearSearchQuery}
              className="cursor-pointer text-gray-400 right-2 absolute"
              title="Vider la recherche"
            >
              <IconX size={20} />
            </div>
          )}
          <InputGroupInput
            placeholder="Recherche..."
            className="text-black"
            value={searchQuery}
            onChange={handleSearchChange}
          />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
        <Link
          href={"/dashboarrd/messages"}
          className="w-10 h-10 bg-white rounded-full p-2 flex items-center justify-center text-primary relative"
        >
          <MessageCircle />
          <div className=" absolute w-2 h-2 rounded-full bg-red-600 right-0 top-1"></div>
        </Link>
        <Link
          href={"/dashboarrd/messages"}
          className="w-10 h-10 bg-white rounded-full p-2 flex items-center justify-center text-primary relative"
        >
          <Bell />
          <div className=" absolute w-2 h-2 rounded-full bg-red-600 right-0 top-1"></div>
        </Link>
      </div>
      <NavUser user={user} />
    </div>
  );
};

export default Header;
