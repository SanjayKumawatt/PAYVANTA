import { motion } from "motion/react";
import { Globe, ShieldCheck, ArrowLeftRight, Code2 } from "lucide-react";

const FEATURES = [
  {
    icon: Globe,
    title: "Cross-Border Payouts",
    text: "The platform will route payments across 100+ countries, handling local rails and currency conversion without manual intervention.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance Embedded",
    text: "KYC, AML screening, and tax withholding logic will be built into every transaction flow - not added as an afterthought.",
  },
  {
    icon: ArrowLeftRight,
    title: "Payin Infrastructure",
    text: "Businesses will accept payments via UPI, cards, net banking, and international transfers through a single API integration.",
  },
  {
    icon: Code2,
    title: "Developer-First API",
    text: "The API is being designed for clean, versioned integration. Clear documentation and a sandbox environment will ship with launch.",
  },
];

export default function FeaturesStrip() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="bg-white py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[32px] font-bold text-[#0A1628]"
          >
            What PAYVANTA Will Handle
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-500 text-[16px] max-w-[520px] mx-auto mt-3"
          >
            The platform is being built around the operational pain points that
            growing businesses hit when they scale payments.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
        >
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="bg-white border border-gray-100 rounded-2xl p-[28px] border-l-4 border-l-blue-600 shadow-sm hover:shadow-md"
              >
                <Icon className="text-blue-600 mb-4" size={28} />
                <h3 className="text-[#0A1628] text-[18px] font-semibold mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-[15px] leading-[1.7]">
                  {feature.text}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}