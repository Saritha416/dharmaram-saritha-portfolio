import { motion } from "framer-motion";
import { FaAward } from "react-icons/fa";

function CertificateCard({ certificate }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="rounded-3xl border border-slate-200 bg-white shadow-lg hover:shadow-2xl transition-all duration-300 p-6"
    >
      <div className="flex items-center gap-4 mb-5">

        <div className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-white text-xl">
          <FaAward />
        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-900">
            {certificate.title}
          </h3>

          <p className="text-blue-600 font-medium">
            {certificate.organization}
          </p>
        </div>

      </div>

      <p className="text-slate-500">
        {certificate.date}
      </p>
    </motion.div>
  );
}

export default CertificateCard;