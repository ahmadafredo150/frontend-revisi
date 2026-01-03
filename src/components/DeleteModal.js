// src/components/DeleteModal.js
import React from "react";
import { FaExclamationTriangle, FaTimes } from "react-icons/fa";
import { motion } from "framer-motion";

const DeleteModal = ({ isOpen, onClose, onConfirm, data }) => {
  if (!isOpen) return null;

  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-semibold text-gray-800">
            Konfirmasi Hapus
          </h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <FaTimes size={20} />
          </button>
        </div>
        {/* Body */}
        <div className="p-6">
          <div className="flex items-center justify-center mb-4">
            <motion.div
              className="bg-red-100 p-4 rounded-full"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5, repeat: 1 }}
            >
              <FaExclamationTriangle className="text-red-500 text-3xl" />
            </motion.div>
          </div>
          <p className="text-center text-gray-600 mb-2">
            Apakah Anda yakin ingin menghapus data absensi:
          </p>
          {data && (
            <div className="bg-gray-50 rounded-lg p-4 mt-4">
              <p className="font-semibold text-gray-800">{data.nama}</p>
              <p className="text-sm text-gray-500">NIM: {data.nim}</p>
              <p className="text-sm text-gray-500">Tanggal: {data.tanggal}</p>
            </div>
          )}
        </div>
        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-4 border-t bg-gray-50 rounded-b-2xl">
          <motion.button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors font-medium"
            whileHover={{ scale: 1.05 }}
          >
            Batal
          </motion.button>
          <motion.button
            onClick={onConfirm}
            className="px-4 py-2 text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors font-medium"
            whileHover={{ scale: 1.05 }}
          >
            Ya, Hapus
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default DeleteModal;
