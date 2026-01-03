// src/pages/EditAbsensi.js
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AbsensiForm from "../components/AbsensiForm";
import Loading from "../components/Loading";
import { getAbsensiById, updateAbsensi } from "../services/api";
import { motion } from "framer-motion";

const EditAbsensi = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getAbsensiById(id);
        setInitialData(response.data);
      } catch (err) {
        setError("Data tidak ditemukan");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleSubmit = async (formData) => {
    try {
      await updateAbsensi(id, formData);
      alert("Data absensi berhasil diupdate!");
      navigate("/");
    } catch (error) {
      alert("Gagal mengupdate data: " + (error.message || "Unknown error"));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <Loading />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className="text-red-600 text-xl mb-4">{error}</p>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Kembali ke Home
          </button>
        </motion.div>
      </div>
    );
  }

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
          <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-8">
            <h1 className="text-2xl font-bold text-white">✏️ Edit Absensi</h1>
            <p className="text-green-100 mt-1">
              Perbarui data absensi mahasiswa
            </p>
          </div>
          {/* Form */}
          <div className="p-6">
            <AbsensiForm
              initialData={initialData}
              onSubmit={handleSubmit}
              isEdit={true}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default EditAbsensi;
