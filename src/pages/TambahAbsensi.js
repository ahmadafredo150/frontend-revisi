// src/pages/TambahAbsensi.js
import React from "react";
import { useNavigate } from "react-router-dom";
import AbsensiForm from "../components/AbsensiForm";
import { createAbsensi } from "../services/api";
import { motion } from "framer-motion";

const TambahAbsensi = () => {
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    try {
      await createAbsensi(formData);
      alert("Data absensi berhasil ditambahkan!");
      navigate("/");
    } catch (error) {
      alert("Gagal menambahkan data: " + (error.message || "Unknown error"));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-8">
            <h1 className="text-2xl font-bold text-white">➕ Tambah Absensi</h1>
            <p className="text-blue-100 mt-1">
              Isi form berikut untuk menambah data absensi baru
            </p>
          </div>
          {/* Form */}
          <div className="p-6">
            <AbsensiForm onSubmit={handleSubmit} isEdit={false} />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TambahAbsensi;
