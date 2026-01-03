// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import TambahAbsensi from "./pages/TambahAbsensi";
import EditAbsensi from "./pages/EditAbsensi";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tambah" element={<TambahAbsensi />} />
          <Route path="/edit/:id" element={<EditAbsensi />} />
        </Routes>
        {/* Footer */}
        <footer className="bg-gray-800 dark:bg-gray-950 text-white py-6 mt-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-gray-400">
              © 2025 Absensi Mahasiswa - Remedial Project
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
