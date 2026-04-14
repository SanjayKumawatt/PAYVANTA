import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Building2, Globe, ShieldCheck, BarChart3, ArrowRight, ShieldAlert } from "lucide-react";

const ENTERPRISE_FEATURES = [
  {
    icon: Globe,
    badge: "Global Disbursement",
    title: "Multi-Currency Payroll Engine",
    text: "Distributed teams across multiple continents today require finance departments to manage a patchwork of local bank accounts and 3rd-party payroll providers, leading to fragmented data and high operational costs.",
    extendedText: "PAYVANTA is engineering a unified disbursement engine that will allow enterprises to fund payroll in one currency and distribute it across 100+ local currencies. The platform is being built to handle the heavy lifting of currency conversion and local clearing house requirements, ensuring employees and contractors receive their exact net pay on time, every single time, regardless of where they are based.",
    image: "https://images.unsplash.com/photo-1616323691211-37bd3af33608?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    icon: ShieldCheck,
    badge: "Governance",
    title: "Institutional Audit Trails",
    text: "For enterprise-grade operations, visibility and accountability are non-negotiable. Current payroll methods often lack a single, immutable source of truth for every state change in a transaction.",
    extendedText: "We are building comprehensive audit logging into the core of the platform. Every payout instruction, approval, FX lock, and settlement event will be recorded with high precision. This will provide your internal audit and finance teams with a clear, exportable trail of exactly how and when company funds were moved, ensuring total transparency and simplified end-of-quarter reporting.",
    image: "https://images.unsplash.com/photo-1573164574572-cb89e39749b4?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    icon: BarChart3,
    badge: "FX Strategy",
    title: "Institutional-Grade FX Access",
    text: "Enterprises moving large volumes across borders are often hit with retail-level exchange rates and hidden 'spreads' by traditional banks, significantly eroding the bottom line.",
    extendedText: "The platform is being designed to provide enterprises with direct access to institutional FX rates. By aggregating volume and utilizing optimized liquidity providers, PAYVANTA will help businesses lock in competitive rates for large-scale payroll batches. This is being engineered to provide predictable cost structures for your international operations, removing the volatility from your global compensation strategy.",
    image: "https://plus.unsplash.com/premium_photo-1664476845274-27c2dabdd7f0?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];

export default function Enterprise() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="bg-white min-h-screen pt-20">
      
      {/* SECTION 1: SECTOR HERO */}
      <section className="bg-[#EFF6FF] py-24 px-6 md:px-16 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="w-full md:w-1/2"
          >
            <div className="flex items-center gap-2 mb-6">
              <Building2 size={18} className="text-blue-600" />
              <span className="text-blue-600 text-[12px] font-semibold tracking-widest uppercase">
                Enterprise & Payroll
              </span>
            </div>
            <h1 className="text-[#0A1628] text-[38px] md:text-[48px] font-[800] leading-[1.15] tracking-tight mb-6">
              Consolidated Payroll <br className="hidden md:block" />
              for Distributed Teams.
            </h1>
            <p className="text-gray-600 text-[16px] md:text-[18px] leading-[1.7] max-w-[500px]">
              Managing a global workforce shouldn't mean managing a dozen different payment vendors. We are building the infrastructure to consolidate your international payroll into a single, controlled, and compliant flow.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="w-full md:w-1/2"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-sm border border-gray-100 aspect-[4/3] bg-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1000&q=80" 
                alt="Modern enterprise office" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0A1628]/20 mix-blend-multiply"></div>
              
              {/* Floating UI Element */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-5 rounded-xl border border-gray-100 shadow-lg">
                <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-3">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Payroll Batch: #ENT_2026_04</span>
                  <span className="text-[10px] bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded uppercase">Verified</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-[10px] text-gray-400 uppercase font-bold tracking-wide">Total Funding</div>
                    <div className="text-lg font-bold text-[#0A1628]">$450,000.00</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-gray-400 uppercase font-bold tracking-wide">Countries</div>
                    <div className="text-lg font-bold text-[#0A1628]">18 Corridors</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: THE PROBLEM STRIP */}
      <section className="bg-white py-20 px-6 md:px-16 border-b border-gray-100">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="bg-red-50 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-6 border border-red-100">
            <ShieldAlert className="text-red-500" size={28} />
          </div>
          <h2 className="text-[#0A1628] text-[28px] md:text-[32px] font-bold mb-6">
            Fragmented payroll is a scaling liability.
          </h2>
          <p className="text-gray-500 text-[16px] md:text-[18px] leading-[1.8]">
            Stitching together multiple vendors for international payroll isn't just an operational headache-it's a massive security and reconciliation risk. When fund flows are scattered across different systems, finance teams lose unified control over treasury, audit trails become unreliable, and failure modes multiply. The infrastructure should simplify your global operations, not add to the complexity.
          </p>
        </motion.div>
      </section>

      {/* SECTION 3: DEEP DIVE FEATURES */}
      <section className="bg-white py-20 px-6 md:px-16">
        <div className="max-w-7xl mx-auto space-y-24">
          {ENTERPRISE_FEATURES.map((feature, index) => {
            const isEven = index % 2 === 0;
            const Icon = feature.icon;

            return (
              <div 
                key={index} 
                className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 md:gap-20 items-center`}
              >
                {/* Content Side */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="w-full md:w-1/2 flex flex-col items-start"
                >
                  <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full mb-5">
                    {feature.badge}
                  </span>
                  <h3 className="text-[#0A1628] text-[28px] md:text-[32px] font-bold mb-4 leading-tight">
                    {feature.title}
                  </h3>
                  <div className="space-y-4 text-gray-500 text-[16px] leading-[1.7]">
                    <p className="font-medium text-gray-700">
                      {feature.text}
                    </p>
                    <p>
                      {feature.extendedText}
                    </p>
                  </div>
                </motion.div>

                {/* Image Side */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
                  className="w-full md:w-1/2"
                >
                  <div className="relative rounded-2xl overflow-hidden bg-gray-100 aspect-[4/3] border border-gray-100 shadow-sm group">
                    <img 
                      src={feature.image} 
                      alt={feature.title} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Consistent Matte Overlay */}
                    <div className="absolute inset-0 bg-[#0A1628]/10 mix-blend-multiply"></div>
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-2.5 rounded-lg shadow-sm">
                      <Icon size={24} className="text-blue-600" />
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: BOTTOM CTA */}
      <section className="bg-[#0A1628] py-24 px-6 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="max-w-2xl mx-auto flex flex-col items-center"
        >
          <h2 className="text-white text-[30px] md:text-[36px] font-bold mb-4 tracking-tight leading-tight">
            Managing a globally distributed team?
          </h2>
          <p className="text-blue-200 text-[16px] md:text-[18px] mb-10 leading-relaxed max-w-[500px]">
            We are actively speaking with enterprise finance leaders to ensure our payroll disbursement infrastructure handles the most complex treasury and compliance requirements.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold rounded-xl px-8 py-4 hover:bg-blue-50 transition-colors shadow-sm"
          >
            Start the Conversation <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>

    </div>
  );
}