import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { RefreshCw, ArrowRight, CircleDashed } from "lucide-react";

export default function EcosystemSection() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const FLOATING_PILLS = [
    { label: "Xero", position: "top-[-20px] left-[10px]", delay: 0 },
    { label: "FreshBooks", position: "top-[40px] right-[-20px]", delay: 0.3 },
    { label: "SAP", position: "top-[150px] left-[-40px]", delay: 0.6 },
    { label: "Oracle", position: "top-[180px] right-[-40px]", delay: 0.9 },
    { label: "Microsoft 365", position: "bottom-[30px] left-[-10px]", delay: 1.2 },
    { label: "Tally", position: "bottom-[-10px] right-[20px]", delay: 1.5 },
  ];

  const CONNECTED_TOOLS = [
    { name: "QuickBooks", status: "Connected", color: "text-green-500", bg: "bg-green-500" },
    { name: "Zoho Books", status: "Connected", color: "text-green-500", bg: "bg-green-500" },
    { name: "Tally Prime", status: "Syncing...", color: "text-blue-500", bg: "bg-blue-500" },
  ];

  return (
    <section className="bg-white py-20 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto md:grid md:grid-cols-2 gap-16 items-center">
        
        {/* LEFT COLUMN */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="mb-16 md:mb-0"
        >
          <div className="text-blue-600 text-[14px] font-semibold tracking-widest uppercase mb-3">
            Integrations
          </div>
          
          <h2 className="text-[#0A1628] text-[32px] font-bold leading-tight max-w-[420px]">
            Connects Where Your Business Already Runs
          </h2>
          
          <div className="mt-5 space-y-4 text-gray-500 text-[16px] leading-[1.7] max-w-[480px]">
            <p>
              PAYVANTA is being built to integrate seamlessly with the tools growing Indian businesses already rely on - including leading ERPs, modern accounting platforms, and CRMs. 
            </p>
            <p>
              We are designing the core infrastructure so that cross-border payment data, real-time FX rates, and fee deductions will flow automatically directly into your general ledger. Planned integrations aim to eliminate the need for manual CSV exports, drastically reduce end-of-month reconciliation errors, and give finance teams complete, unified visibility across all international transactions.
            </p>
          </div>

          <Link
            to="/developers"
            className="inline-flex items-center gap-1 text-blue-600 font-medium mt-8 hover:text-blue-800 hover:underline transition-all"
          >
            View Developer Roadmap <ArrowRight size={16} />
          </Link>
        </motion.div>

        {/* RIGHT COLUMN */}
        <div className="relative w-full flex justify-center items-center min-h-[450px]">
          
          {/* Floating Badges */}
          {FLOATING_PILLS.map((pill, index) => (
            <motion.div
              key={index}
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: pill.delay,
              }}
              className={`absolute ${pill.position} bg-white border border-gray-200 rounded-full px-4 py-2 text-sm font-medium text-gray-600 shadow-sm z-0 pointer-events-none hidden sm:block`}
            >
              {pill.label}
            </motion.div>
          ))}

          {/* Center Mockup Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative z-10 w-full max-w-[320px] bg-white rounded-2xl shadow-xl p-6 border border-gray-100"
          >
            {/* Card Header */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-blue-600 font-bold tracking-tight text-sm">
                PAYVANTA
              </span>
              <span className="text-[11px] text-gray-500 font-medium bg-gray-50 px-2.5 py-1 rounded-md border border-gray-100">
                Ecosystem Sync
              </span>
            </div>

            {/* Sync Status Row */}
            <div className="flex items-center gap-2 mb-5">
              <div className="bg-blue-50 p-2 rounded-full">
                <RefreshCw size={16} className="text-blue-600" />
              </div>
              <span className="text-sm font-medium text-[#0A1628]">
                Last sync: <span className="text-gray-400 font-normal">just now</span>
              </span>
            </div>

            <hr className="border-gray-100 mb-5" />

            {/* Connected Tools List */}
            <div className="space-y-4">
              {CONNECTED_TOOLS.map((tool, idx) => (
                <div key={idx} className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="relative flex items-center justify-center w-4 h-4">
                      {tool.status === "Connected" ? (
                        <div className={`w-2.5 h-2.5 rounded-full ${tool.bg}`}></div>
                      ) : (
                        <CircleDashed size={14} className={tool.color} />
                      )}
                    </div>
                    <span className="text-[14px] font-medium text-[#0A1628] group-hover:text-blue-600 transition-colors">
                      {tool.name}
                    </span>
                  </div>
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded bg-gray-50 border border-gray-100 ${
                      tool.status === "Connected" ? "text-green-600" : "text-blue-600"
                    }`}
                  >
                    {tool.status}
                  </span>
                </div>
              ))}
            </div>

            {/* Fake loader bottom */}
            <div className="mt-6 pt-4 border-t border-gray-50 flex justify-center">
               <div className="flex gap-1.5">
                  <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0 }} className="w-1.5 h-1.5 bg-gray-300 rounded-full"></motion.div>
                  <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }} className="w-1.5 h-1.5 bg-gray-300 rounded-full"></motion.div>
                  <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }} className="w-1.5 h-1.5 bg-gray-300 rounded-full"></motion.div>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}