import React from "react";
import Hero from "./pages/Hero";
import Donations from "./pages/Donations";
import "./App.css";

export default function App() {
  return (
    <div className="app-shell">
      <header className="header p-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/vite.svg" alt="vite" className="w-10 h-10" />
            <h1 className="text-xl font-semibold">Charojem</h1>
          </div>
          <nav className="text-sm text-gray-700">
            <a href="#donations" className="mr-4">Donations</a>
            <a href="#post">Post</a>
          </nav>
        </div>
      </header>

      <main className="content max-w-5xl mx-auto">
        <Hero />
        <div id="donations" className="mt-8">
          <Donations />
        </div>
      </main>

      <footer className="footer">
        Built with ❤️ — Charojem starter
      </footer>
    </div>
  );
}
