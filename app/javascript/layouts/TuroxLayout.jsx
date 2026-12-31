import React from 'react';
import AppFooter from "~/layouts/AppFooter";
import TuroxNavigation from "@/layouts/TuroxNavigation";
import FlashToast from '~/components/FlashToast';

function TuroxLayout({ children }) {
  return (
    <div id="turox-layout" className="bg-gray-50 md:bg-application min-h-screen flex flex-col">
      <TuroxNavigation />
      <main className="container mx-auto flex-1 flex flex-col">
        {children}
      </main>
      <AppFooter />
      <FlashToast />
    </div>
  );
}

export default TuroxLayout;