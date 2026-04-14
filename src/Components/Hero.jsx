import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <section className="bg-[#EFF6FF] py-28 px-6 md:px-16 relative overflow-hidden flex items-center min-h-[calc(100vh-80px)]">
      {/* Decorative Dark Navy Circle */}
      <div className="absolute right-[-15%] top-[5%] md:top-1/2 md:-translate-y-1/2 w-[500px] h-[500px] md:w-[700px] md:h-[700px] bg-[#0A1628] rounded-full z-0 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* LEFT COLUMN */}
        <div className="flex flex-col items-start">
          <motion.h1
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-[36px] md:text-[48px] font-[800] text-[#0A1628] leading-tight tracking-tight"
          >
            <span className="block">Payments Infrastructure</span>
            <span className="block">for Indian Businesses</span>
            <span className="block">Going Global.</span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
            className="text-gray-500 text-[18px] leading-[1.7] max-w-[480px] mt-[20px]"
          >
            PAYVANTA is being built for businesses that need fast, compliant
            cross-border payins and payouts - without stitching together three
            different vendors to make it work.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
            className="mt-[36px]"
          >
            <Link
              to="/contact"
              className="inline-flex bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl px-8 py-4 text-base transition-colors"
            >
              Request Early Access
            </Link>
          </motion.div>
        </div>

        {/* RIGHT COLUMN - LAYERED MOCKUP UI */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative flex justify-center md:justify-end mt-12 md:mt-0 "
        >
          {/* Floating Container Wrapper */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            {/* Back Card */}
            <div className="absolute -top-6 -left-8 md:-left-12 w-[340px] bg-white rounded-2xl shadow-lg p-4 -rotate-2 z-0">
              <div className="flex items-center justify-between mb-4">
                <span className="text-blue-600 font-bold text-sm tracking-tight">
                  PAYVANTA
                </span>
                <span className="text-[10px] text-gray-500 font-medium bg-gray-100 px-2 py-1 rounded">
                  Dashboard
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-gray-50 pt-3">
                <span className="text-sm text-gray-500 font-medium">
                  Payin Received
                </span>
                <span className="font-bold text-[#0A1628]">
                  ₹84,500.00{" "}
                  <span className="text-[10px] text-gray-400 font-normal">
                    INR
                  </span>
                </span>
              </div>
            </div>

            {/* Front Card */}
            <div className="relative w-full max-w-[380px] bg-white rounded-2xl shadow-xl p-5 z-10 border border-gray-50 mt-18 ">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <span className="font-semibold text-[#0A1628] text-sm">
                  Payments Overview
                </span>
                <span className="text-[11px] bg-blue-50 text-blue-600 px-2.5 py-1 rounded-full font-medium border border-blue-100">
                  Filters
                </span>
              </div>

              {/* Table Rows */}
              <div className="space-y-4 mb-4">
                {/* Row 1 */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button className="bg-blue-600 hover:bg-blue-700 transition-colors text-white text-[10px] font-bold px-2.5 py-1.5 rounded-md">
                      Pay Now
                    </button>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-[#0A1628] leading-none mb-1">
                        Riya Exports
                      </span>
                      <span className="text-[11px] text-gray-400">
                        12/03/26
                      </span>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-[#0A1628]">
                    ₹12,000
                  </span>
                </div>

                {/* Row 2 */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button className="bg-blue-600 hover:bg-blue-700 transition-colors text-white text-[10px] font-bold px-2.5 py-1.5 rounded-md">
                      Pay Now
                    </button>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-[#0A1628] leading-none mb-1">
                        Mehta Logistics
                      </span>
                      <span className="text-[11px] text-gray-400">
                        14/03/26
                      </span>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-[#0A1628]">
                    ₹45,500
                  </span>
                </div>

                {/* Row 3 */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button className="bg-blue-600 hover:bg-blue-700 transition-colors text-white text-[10px] font-bold px-2.5 py-1.5 rounded-md">
                      Pay Now
                    </button>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-[#0A1628] leading-none mb-1">
                        Sunrise Traders
                      </span>
                      <span className="text-[11px] text-gray-400">
                        15/03/26
                      </span>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-[#0A1628]">
                    ₹8,750
                  </span>
                </div>
              </div>

              {/* View All */}
              <button className="flex items-center gap-1 text-[12px] text-blue-600 font-medium hover:text-blue-700 transition-colors mb-5">
                View All <ArrowRight size={14} />
              </button>

              {/* Divider / Batches Overview */}
              <div className="border-t border-gray-100 pt-4">
                <div className="text-[11px] text-gray-400 font-medium mb-3 uppercase tracking-wider">
                  Batches Overview
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-[#0A1628]">
                      Batch 001
                    </span>
                    <span className="text-[10px] text-green-700 bg-green-100 px-1.5 py-0.5 rounded font-bold">
                      100%
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-[#0A1628]">
                    ₹66,250{" "}
                    <span className="text-[11px] text-gray-400 font-normal">
                      total
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}