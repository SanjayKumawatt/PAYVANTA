import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Users, Store, Rss, Building2, X, ArrowRight, CheckCircle } from "lucide-react";

const SECTORS = [
  {
    icon: Users,
    badge: "Gig & Freelance Platforms",
    image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=800&q=80",
    problem: "Mass payouts to hundreds of workers, each with different bank details, localized routing rules, and tax situations, are handled manually today - leading to severe administrative bottlenecks, payment errors, and massive compliance gaps at scale.",
    solution: "The platform will automate bulk disbursements natively. With embedded tax logic and dynamic routing, each worker will receive the precise amount with the correct local documentation generated automatically - entirely without manual intervention from your finance team."
  },
  {
    icon: Store,
    badge: "Marketplaces",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
    problem: "Marketplace operators collect from buyers and need to split funds across multiple sellers or vendors. This is a complex multi-party flow that most standard payment gateways do not natively support, forcing companies into expensive custom engineering and fragile workarounds.",
    solution: "PAYVANTA will provide native split-payment and escrow infrastructure designed specifically for the marketplace model. Complex fund routing, platform fee deductions, and seller disbursements will be handled securely at the API level - no workarounds needed."
  },
  {
    icon: Rss,
    badge: "Creator & Content Platforms",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80",
    problem: "Creators across geographies need recurring, reliable payouts in their local currency, backed by proper tax documentation. Today, platforms are forced to stitch together multiple disparate tools and rely on heavy manual reconciliation to make this work.",
    solution: "Multi-currency recurring payout flows, complete with automatic FX handling and synchronized documentation, are being built into the platform from the ground up. Creators will experience seamless, predictable payments regardless of their geographical location."
  },
  {
    icon: Building2,
    badge: "Enterprise & Payroll",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    problem: "Running multi-currency payroll for globally distributed teams means heavily relying on a patchwork of vendors. Each vendor introduces its own reconciliation process, settlement delays, and unique failure modes, stripping finance teams of unified control.",
    solution: "PAYVANTA will consolidate international payroll disbursement into a single, tightly controlled flow. The system will feature comprehensive audit trails, role-based approvals, and built-in multi-currency support, ensuring enterprise-grade security and transparency."
  }
];

export default function Solutions() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <div className="bg-white min-h-screen pt-24">
      
      {/* SECTION 1: HERO */}
      <section className="bg-[#EFF6FF] py-24 px-6 md:px-16 text-center flex flex-col items-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="max-w-4xl mx-auto"
        >
          <span className="text-blue-600 text-[12px] md:text-sm font-semibold tracking-widest uppercase mb-4 block">
            Sector Focus
          </span>
          <h1 className="text-[#0A1628] text-[36px] md:text-[42px] font-[800] leading-tight mb-6 tracking-tight">
            Payment Problems Worth Solving
          </h1>
          <p className="text-gray-500 text-[16px] md:text-[18px] leading-[1.7] max-w-[560px] mx-auto">
            PAYVANTA is being built around specific, real pain points in these sectors - not as a generic payment gateway that attempts to do everything averagely. We are engineering focused infrastructure for complex financial flows.
          </p>
        </motion.div>
      </section>

      {/* SECTION 2: SECTOR CARDS */}
      <section className="bg-white py-20 px-6 md:px-16">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          {SECTORS.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div 
                key={index}
                variants={fadeInUp}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-shadow duration-300"
              >
                {/* Matte Image Block */}
                <div className="relative h-56 w-full bg-gray-100 overflow-hidden">
                  <img 
                    src={card.image} 
                    alt={card.badge} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle dark overlay to maintain the matte, non-glossy aesthetic */}
                  <div className="absolute inset-0 bg-[#0A1628]/10 mix-blend-multiply"></div>
                </div>

                {/* Content Block */}
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-blue-50 p-2 rounded-lg text-blue-600 border border-blue-100">
                      <Icon size={24} />
                    </div>
                    <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                      {card.badge}
                    </span>
                  </div>

                  {/* Problem Block */}
                  <div>
                    <div className="text-[11px] font-semibold text-red-500 tracking-widest uppercase mb-2">
                      The Problem
                    </div>
                    <p className="text-gray-700 text-[15px] leading-[1.6]">
                      {card.problem}
                    </p>
                  </div>

                  <hr className="border-gray-100 my-6" />

                  {/* Solution Block */}
                  <div>
                    <div className="text-[11px] font-semibold text-blue-600 tracking-widest uppercase mb-2">
                      What PAYVANTA Will Do
                    </div>
                    <p className="text-gray-500 text-[15px] leading-[1.6]">
                      {card.solution}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* SECTION 3: CONTRAST STRIP */}
      <section className="bg-[#0A1628] py-16 px-6 md:px-16">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-white text-[28px] font-bold text-center mb-12">
            Built for specific problems. Not everything for everyone.
          </h2>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
            {/* Generic Column */}
            <div className="flex flex-col items-center text-center max-w-[240px]">
              <div className="bg-red-500/10 p-3 rounded-full mb-4">
                <X size={32} className="text-red-400" />
              </div>
              <span className="text-white font-semibold text-[16px] mb-2">Generic gateway</span>
              <span className="text-gray-400 text-sm leading-relaxed">
                One size fits all means nothing fits well.
              </span>
            </div>

            {/* Separator */}
            <ArrowRight size={32} className="text-blue-400 hidden md:block" />
            <div className="w-[2px] h-8 bg-blue-900 md:hidden"></div>

            {/* Payvanta Column */}
            <div className="flex flex-col items-center text-center max-w-[240px]">
              <div className="bg-green-500/10 p-3 rounded-full mb-4">
                <CheckCircle size={32} className="text-green-400" />
              </div>
              <span className="text-white font-semibold text-[16px] mb-2">PAYVANTA</span>
              <span className="text-gray-400 text-sm leading-relaxed">
                Designed around your sector's actual payment flows.
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 4: BOTTOM CTA */}
      <section className="bg-white py-20 px-6 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-[#0A1628] text-[30px] font-bold mb-4 tracking-tight">
            Is your sector on this list?
          </h2>
          <p className="text-gray-500 text-[16px] mb-8 max-w-[480px] mx-auto">
            Write to us - we are actively speaking with growing businesses in each of these sectors as we build the core infrastructure.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl px-8 py-4 transition-colors"
          >
            Start the Conversation <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>

    </div>
  );
}