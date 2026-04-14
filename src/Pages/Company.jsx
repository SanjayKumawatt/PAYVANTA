import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const COMPANY_FACTS = [
  { label: "Registered Name", value: "PAYVANTA PAYMENTS SERVICES PRIVATE LIMITED" },
//   { label: "Incorporated", value: "19 February 2026" },
  { label: "Registered Address", value: "C/o Shri M A Garud, Lokmanengar, Parbhani, Parbhani, Maharashtra - 431401" },
  { label: "Domain", value: "payvantadigital.in" },
  { label: "Status", value: "Platform in development - pre-launch" },
  { label: "Contact", value: "touch@payvantadigital.in" },
];

export default function Company() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  return (
    <div className="bg-white min-h-screen pt-20">
      
      {/* SECTION 1: EDITORIAL HERO */}
      <section className="bg-white py-24 px-6 md:px-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="max-w-3xl mx-auto"
        >
          <h1 className="text-[#0A1628] text-[32px] md:text-[38px] font-[800] leading-[1.2] tracking-tight">
            Moving money across borders is harder than it should be in 2026.
          </h1>
          <p className="text-gray-600 text-[16px] md:text-[18px] leading-[1.8] mt-[24px]">
            Businesses that pay workers, creators, or suppliers internationally are currently forced to stitch together multiple payment vendors. They manage compliance flows manually outside the system, battle through unpredictable FX rates, and spend days at month-end reconciling transactions across three different dashboards. This fragmentation is the exact problem PAYVANTA is being built to fix.
          </p>
          <p className="text-gray-600 text-[16px] md:text-[18px] leading-[1.8] mt-[20px]">
            We are building unified payments infrastructure - bringing payins, payouts, automated compliance, and real-time ledger reconciliation into one single, coherent place. We are not building just another consumer wallet. We are not building a simple generic gateway. We are building robust financial infrastructure for scale.
          </p>
          
          {/* Contextual Image */}
          <div className="mt-12 rounded-xl overflow-hidden aspect-[21/9] bg-gray-100 relative">
             <img 
               src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80" 
               alt="Financial infrastructure concept" 
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-[#0A1628]/5 mix-blend-multiply"></div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 2: WHAT WE ARE BUILDING */}
      <section className="bg-[#EFF6FF] py-20 px-6 md:px-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-[#0A1628] text-[28px] font-bold mb-12 tracking-tight">
            What PAYVANTA Is
          </h2>

          <div className="space-y-10">
            {/* Item 1 */}
            <div className="flex items-start group">
              <div className="text-blue-600 text-4xl font-black mr-6 mt-[-4px] tracking-tighter opacity-80 group-hover:opacity-100 transition-opacity">
                01
              </div>
              <div>
                <h3 className="text-[#0A1628] text-[18px] font-semibold mb-2">
                  Payments Infrastructure
                </h3>
                <p className="text-gray-500 text-[15px] leading-relaxed">
                  A single platform for payins and payouts - not a point solution. We are engineering the core engine to abstract away the complexities of routing networks and correspondent banking.
                </p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex items-start group">
              <div className="text-blue-600 text-4xl font-black mr-6 mt-[-4px] tracking-tighter opacity-80 group-hover:opacity-100 transition-opacity">
                02
              </div>
              <div>
                <h3 className="text-[#0A1628] text-[18px] font-semibold mb-2">
                  Compliance-First
                </h3>
                <p className="text-gray-500 text-[15px] leading-relaxed">
                  Tax withholding, KYC checks, and global AML logic will be embedded directly into every transaction flow by design, ensuring you stay compliant automatically as you scale into new markets.
                </p>
              </div>
            </div>

            {/* Item 3 */}
            <div className="flex items-start group">
              <div className="text-blue-600 text-4xl font-black mr-6 mt-[-4px] tracking-tighter opacity-80 group-hover:opacity-100 transition-opacity">
                03
              </div>
              <div>
                <h3 className="text-[#0A1628] text-[18px] font-semibold mb-2">
                  Developer-Ready
                </h3>
                <p className="text-gray-500 text-[15px] leading-relaxed">
                  An API built for clean integration and predictable performance - not just a dashboard-only tool. We are designing endpoints that engineering teams will actually enjoy working with.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 3: COMPANY FACTS */}
      <section className="bg-white py-20 px-6 md:px-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-[#0A1628] text-[28px] font-bold tracking-tight">
            The Company
          </h2>
          <p className="text-gray-500 text-[16px] leading-[1.8] mt-4 mb-10">
            PAYVANTA PAYMENTS SERVICES PRIVATE LIMITED is  registered in India. The company is actively in the process of building its core payments platform architecture. We are a small, focused founding team working strictly on solving the cross-border B2B transaction problem.
          </p>

          <motion.div 
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6"
          >
            {COMPANY_FACTS.map((fact, index) => (
              <motion.div 
                key={index} 
                variants={fadeInUp}
                className="border-b border-gray-100 pb-4 last:border-b-0 md:[&:nth-last-child(-n+2)]:border-b-0"
              >
                <div className="text-[11px] text-gray-400 font-semibold uppercase tracking-widest mb-1.5">
                  {fact.label}
                </div>
                <div className="text-gray-800 font-medium text-[14px]">
                  {fact.value}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION 4: CLOSING CTA */}
      <section className="bg-[#0A1628] py-24 px-6 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="max-w-2xl mx-auto flex flex-col items-center"
        >
          <h2 className="text-white text-[28px] md:text-[32px] font-bold mb-4 tracking-tight">
            We are building this in the open.
          </h2>
          <p className="text-blue-200 text-[16px] md:text-[18px] mb-8 leading-relaxed max-w-[500px]">
            If you are a business operator with a recurring payments problem, an engineer, or an investor - we want to hear from you as we shape this infrastructure.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold rounded-xl px-8 py-4 hover:bg-blue-50 transition-colors shadow-sm hover:shadow-md"
          >
            Reach Us <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>

    </div>
  );
}