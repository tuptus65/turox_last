import React from 'react';
import AppNavigation from "~/layouts/AppNavigation";
import AppFooter from "~/layouts/AppFooter";
import {Link} from "@inertiajs/react";
import {turox_root_path} from "@/routes.js";
import turoxStamp from "~/assets/pieczec_tuptus.png";

function AppLayout({ children }) {
  return (
    <div id="app-layout" className="bg-gray-50 md:bg-application min-h-screen flex flex-col">
      <AppNavigation />
      <main className="container mx-auto flex-1 flex flex-col">
          {children}
          <Link href={turox_root_path()} className="flex justify-end">
              <img src={turoxStamp} alt="Pieczec Tuptus" className="w-[48px] h-[48px] "/>
          </Link>
      </main>
      <AppFooter />
    </div>
  );
}

export default AppLayout;