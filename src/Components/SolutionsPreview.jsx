import { motion } from "motion/react";
import { Users, Store, Rss, Building2 } from "lucide-react";

const SOLUTIONS = [
  {
    icon: Users,
    image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=600&q=80",
    badge: "Gig Platforms",
    title: "Mass Payouts to Workers",
    text: "Bulk disbursements to hundreds of workers will be automated, with tax compliance and local regulatory checks embedded from the very first transaction to ensure seamless scaling.",
  },
  {
    icon: Store,
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80",
    badge: "Marketplaces",
    title: "Split Payments & Escrow",
    text: "Native split-payment logic and escrow flows will be built directly into the core engine - no complex workarounds or third-party plugins needed for the modern marketplace model.",
  },
  {
    icon: Rss,
    // bgOverlay: "bg-violet-600/70",
    image: "https://images.unsplash.com/photo-1678227547316-fb79e35b085d?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    badge: "Creator Economy",
    title: "Recurring Creator Payouts",
    text: "Multi-currency recurring payouts to international creators, with automatic FX handling, transparent fee structures, and proper tax documentation built strictly into the flow.",
  },
  {
    icon: Building2,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80",
    badge: "Enterprise Payroll",
    title: "Multi-Currency Payroll",
    text: "Distributed team payroll across multiple currencies will be consolidated into a single controlled disbursement flow, featuring comprehensive audit trails and role-based approvals.",
  },
];

export default function SolutionsPreview() {
  return (
    <section className="bg-[#EFF6FF] py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-[#0A1628] text-[32px] font-bold">
            Built for Specific Sectors
          </h2>
          <p className="text-gray-500 text-[16px] mt-[12px] max-w-[600px]">
            PAYVANTA is being designed around the payment problems that specific
            industries face - not as a generic gateway.
          </p>
        </motion.div>

        {/* Scrollable Cards Container */}
        <div className="flex overflow-x-auto gap-6 mt-10 pb-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] snap-x snap-mandatory">
          {SOLUTIONS.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="min-w-[280px] max-w-[280px] shrink-0 snap-start flex flex-col group cursor-grab active:cursor-grabbing shadow-sm hover:shadow-xl transition-shadow duration-300 rounded-2xl"
              >
                {/* Top Image Block with Color Overlay */}
                <div className="relative h-44 rounded-t-2xl overflow-hidden bg-gray-100">
                  <img 
                    src={card.image} 
                    alt={card.title} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 flex items-center justify-center transition-colors duration-300 ${card.bgOverlay} backdrop-blur-[1px]`}>
                    <Icon size={40} className="text-white drop-shadow-md transform transition-transform duration-300 group-hover:scale-110" />
                  </div>
                </div>

                {/* Bottom Content Block */}
                <div className="bg-white rounded-b-2xl p-5 border border-t-0 border-gray-100 flex-1 flex flex-col relative z-10">
                  <div className="self-start bg-blue-50 text-blue-700 text-[11px] font-bold tracking-wide uppercase px-3 py-1.5 rounded-full mb-4 inline-block">
                    {card.badge}
                  </div>
                  <h3 className="text-[17px] font-semibold text-[#0A1628] mb-2 tracking-tight">
                    {card.title}
                  </h3>
                  <p className="text-[14px] text-gray-500 leading-[1.6]">
                    {card.text}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}