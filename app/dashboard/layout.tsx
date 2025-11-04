import Header from "@/src/presentation/layout/Header";
import SideBar from "@/src/presentation/layout/SideBar";
import React from "react";

interface LayoutProps {
  children: React.ReactNode;
}

const layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="bg-secondary h-screen w-full pl-5 text-white overflow-hidden">
      <div className="flex gap-5">
        <aside className="h-screen">
          <SideBar />
        </aside>
        <main className="flex h-screen flex-col px-5 py-[20px] overflow-y-auto gap-5 bg-primary rounded-l-2xl flex-1">
          <header>
            <Header />
          </header>
          <section className="flex-1">{children}</section>
        </main>
      </div>
    </div>
  );
};

export default layout;
