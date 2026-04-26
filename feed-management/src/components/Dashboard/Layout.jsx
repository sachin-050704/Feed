import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  const [isOpen, setIsOpen] = useState(true);

  // 👇 Auto close on small screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 800) {
        setIsOpen(false);
      } else {
        setIsOpen(true);
      }
    };

    handleResize(); // run on load
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex" style={{overflow:"hidden"}}>
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      <div
        className={`flex-1 min-h-screen bg-gray-100 transition-all duration-300 ${
          isOpen ? "ml-64" : "ml-0 md:ml-16"
        }`}
      >
        {/* 🔥 Top Bar (Hamburger) */}
        <div className="bg-white shadow mb-3 md:block lg:hidden">
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden px-3 py-1 text-black rounded text-4xl"
          >
            ☰
          </button>
        </div>

        <div className="p-4 space-y-3">{children}</div>
      </div>
    </div>
  );
}