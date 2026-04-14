import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";

const FEATURES = [
  {
    badge: "Payout Routing",
    title: "Intelligent Payout Routing",
    text: "The system will evaluate available rails, costs, and settlement times to route each transaction optimally. Businesses will not need to manually manage banking corridors or monitor exchange rate windows.",
    extendedText: "Our infrastructure is being engineered to dynamically switch networks in real-time. Whether you are disbursing funds locally or internationally, the API will automatically calculate the most efficient channel based on liquidity and corridor health, fully abstracting the underlying banking complexities from your finance team.",
    image: "https://images.unsplash.com/photo-1719381565370-86f9d7a9fc34?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    mockType: "routing",
  },
  {
    badge: "Compliance",
    title: "Tax & Compliance Automation",
    text: "Withholding logic, form generation, and AML screening will be embedded into every payout flow. The platform is being built to remove the compliance burden from the operations team entirely.",
    extendedText: "Compliance will not be an afterthought. The system is designed to trigger local tax calculations natively, securely generate necessary declarations, and run instant payee screening against global databases before any funds are cleared for settlement.",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1000&q=80",
    mockType: "compliance",
  },
  {
    badge: "Payin Acceptance",
    title: "Multi-Method Payin Layer",
    text: "The platform will support multiple inbound payment methods - UPI, cards, net banking, and international transfers - under a single API layer. One integration, all inbound flows.",
    extendedText: "We are unifying fragmented regional payment methods into a cohesive architecture. You will be able to offer customers localized checkout options without needing to maintain separate gateway integrations, reconcile disparate settlement reports, or manage multiple vendor relationships.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80",
    mockType: "payin",
  },
  {
    badge: "Visibility",
    title: "Real-Time Transaction Ledger",
    text: "A live transaction ledger will give businesses visibility into every payment state - initiated, in-transit, settled, or returned - without needing to query multiple systems.",
    extendedText: "The ledger will act as the immutable single source of truth for your finance operations. Every fee, conversion rate, and state change will be recorded transparently, eliminating end-of-month reconciliation nightmares and providing structured data ready for seamless ERP ingestion.",
    image: "https://images.unsplash.com/photo-1584472666879-7d92db132958?q=80&w=401&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    mockType: "ledger",
  },
];

export default function Platform() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const renderMockUI = (type) => {
    switch (type) {
      case "routing":
        return (
          <div className="space-y-3 w-full">
            <div className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">
              <span className="text-[14px] font-medium text-[#0A1628]">🇮🇳 India · IMPS</span>
              <span className="text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded font-bold uppercase tracking-wide">Optimal</span>
            </div>
            <div className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">
              <span className="text-[14px] font-medium text-[#0A1628]">🇺🇸 USA · ACH</span>
              <span className="text-[10px] bg-gray-200 text-gray-700 px-2 py-1 rounded font-bold uppercase tracking-wide">Standard</span>
            </div>
            <div className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">
              <span className="text-[14px] font-medium text-[#0A1628]">🇬🇧 UK · Faster Payments</span>
              <span className="text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded font-bold uppercase tracking-wide">Optimal</span>
            </div>
          </div>
        );
      case "compliance":
        return (
          <div className="space-y-4 w-full">
            {["KYC Verified", "AML Screening", "Withholding Calculated", "Form Generated"].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-blue-600 shrink-0" />
                <span className="text-[14px] font-medium text-[#0A1628]">{item}</span>
              </div>
            ))}
          </div>
        );
      case "payin":
        return (
          <div className="grid grid-cols-2 gap-3 w-full">
            {["UPI", "Cards", "Net Banking", "SWIFT"].map((method, i) => (
              <div key={i} className="bg-white border border-blue-200 text-center py-2.5 rounded-lg text-[13px] font-semibold text-[#0A1628] shadow-sm">
                {method}
              </div>
            ))}
          </div>
        );
      case "ledger":
        return (
          <div className="space-y-3 w-full">
            {[
              { id: "txn_9841...", status: "Settled", bg: "bg-green-100 text-green-700", amt: "₹45,000" },
              { id: "txn_9842...", status: "In Transit", bg: "bg-amber-100 text-amber-700", amt: "₹12,500" },
              { id: "txn_9843...", status: "Initiated", bg: "bg-blue-100 text-blue-700", amt: "₹8,200" },
            ].map((row, i) => (
              <div key={i} className="flex items-center justify-between border-b border-gray-100 last:border-0 pb-3 last:pb-0">
                <div className="flex flex-col gap-1">
                  <span className="text-[12px] text-gray-500 font-mono">{row.id}</span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded w-fit ${row.bg}`}>{row.status}</span>
                </div>
                <span className="text-[14px] font-bold text-[#0A1628]">{row.amt}</span>
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      
      {/* SECTION 1: HERO */}
      <section className="bg-[#EFF6FF] py-24 px-6 md:px-16 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="max-w-4xl mx-auto mt-8"
        >
          <span className="text-blue-600 text-sm font-semibold tracking-widest uppercase mb-4 block">
            In Development
          </span>
          <h1 className="text-[#0A1628] text-[36px] md:text-[42px] font-[800] max-w-[640px] mx-auto leading-tight tracking-tight">
            A Payments Stack Built for What Comes Next
          </h1>
          <p className="text-gray-500 text-[16px] md:text-[18px] leading-[1.7] max-w-[560px] mx-auto mt-4">
            We are building PAYVANTA to handle the payment complexity that growing businesses face - locally and across borders. Here is what the platform will do.
          </p>
        </motion.div>
      </section>

      {/* SECTION 2: FEATURE BLOCKS */}
      <section className="bg-white py-10 md:py-20 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          {FEATURES.map((feature, index) => {
            const isEven = index % 2 !== 0; // 0-indexed, so 1 and 3 are "even" blocks in visual alternating

            return (
              <div
                key={index}
                className={`py-16 border-b border-gray-100 last:border-none flex flex-col ${
                  isEven ? "md:flex-row-reverse" : "md:flex-row"
                } gap-12 md:gap-16 items-center`}
              >
                {/* Text Content Side */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="w-full md:w-1/2 flex flex-col items-start"
                >
                  <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full inline-block mb-4">
                    {feature.badge}
                  </span>
                  <h2 className="text-[#0A1628] text-[26px] font-[700] mb-3 leading-tight">
                    {feature.title}
                  </h2>
                  <div className="text-gray-500 text-[16px] leading-[1.7] space-y-4">
                    <p>{feature.text}</p>
                    <p>{feature.extendedText}</p>
                  </div>
                </motion.div>

                {/* Visual Content Side */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
                  className="w-full md:w-1/2 relative"
                >
                  {/* Image Background */}
                  <div className="relative w-full aspect-[4/3] rounded-2xl bg-gray-100 overflow-hidden shadow-sm border border-gray-100">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#0A1628]/10 mix-blend-multiply"></div>
                  </div>

                  {/* Tailwind UI Card Mock Overlaid */}
                  <motion.div 
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="absolute -bottom-6 -right-2 sm:-bottom-8 sm:-right-8 w-[280px] sm:w-[320px] bg-white rounded-2xl shadow-md p-6 z-10 border border-gray-100"
                  >
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-50">
                      <span className="text-[12px] font-semibold text-gray-400 tracking-wider uppercase">System Preview</span>
                      <div className="flex gap-1">
                         <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                         <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                         <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                      </div>
                    </div>
                    {renderMockUI(feature.mockType)}
                  </motion.div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: BOTTOM CTA */}
      <section className="bg-[#0A1628] py-20 px-6 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-white text-[32px] font-bold leading-tight mb-4">
            Want to follow the build?
          </h2>
          <p className="text-blue-200 text-[16px] mb-8">
            Register early interest and we will reach out when developer access opens.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold rounded-xl px-8 py-4 hover:bg-blue-50 transition-colors"
          >
            Request Early Access <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>

    </div>
  );
}