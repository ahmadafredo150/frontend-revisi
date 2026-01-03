// src/components/Loading.js
import React from "react";
import { motion } from "framer-motion";

const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <motion.div
        className="rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      ></motion.div>
      <motion.p
        className="mt-4 text-gray-600 font-medium"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Memuat data...
      </motion.p>
    </div>
  );
};

export default Loading;
