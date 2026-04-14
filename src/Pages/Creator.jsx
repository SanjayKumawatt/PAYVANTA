import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Rss, Repeat, Banknote, FileCheck, ArrowRight, ShieldAlert } from "lucide-react";

const CREATOR_FEATURES = [
  {
    icon: Repeat,
    badge: "Automated Cycles",
    title: "Recurring Multi-Currency Payouts",
    text: "Most content platforms are forced to manually compile payout lists every single month. Tracking who crossed the minimum payout threshold and managing currency conversions manually creates massive friction.",
    extendedText: "PAYVANTA is engineering a recurring payout engine designed for automated revenue-share models. Set up a creator once, and our API will automatically trigger payouts based on your custom billing cycles and threshold rules. The system will handle the currency conversion from your base currency to the creator's local currency at institutional FX rates, completely eliminating the monthly CSV upload chore.",
    image: "https://plus.unsplash.com/premium_photo-1682002058631-69092253a884?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    icon: Banknote,
    badge: "Financial Transparency",
    title: "Transparent FX & Zero Hidden Fees",
    text: "When sending international wires, intermediary banks routinely shave 3-5% off creator earnings through poor exchange rates and hidden correspondent fees, leading to angry support tickets.",
    extendedText: "We are building direct local rails to bypass the legacy SWIFT network wherever possible. Our infrastructure will lock in FX rates before the transaction executes, allowing you to show creators exactly what they will receive in their dashboard. This guarantees financial transparency, ensuring your top talent gets their full expected earnings without unpleasant surprises.",
    image: "https://images.unsplash.com/photo-1725258080098-727051947997?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    icon: FileCheck,
    badge: "Tax Compliance",
    title: "Automated Tax Documentation",
    text: "Managing W-8BENs, 1099s, and local equivalent tax forms for a globally distributed creator base is a severe compliance nightmare that finance teams struggle to keep up with.",
    extendedText: "PAYVANTA will embed document collection and generation directly into the payout flow. The platform is being designed to automatically withhold necessary taxes based on the creator's exact geographical jurisdiction and dynamically generate end-of-year tax documentation. This keeps your platform fully compliant across borders with zero manual effort from your operations team.",
    image: "https://plus.unsplash.com/premium_photo-1679923906285-386991e8d862?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];

export default function Creators() {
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
              <Rss size={18} className="text-blue-600" />
              <span className="text-blue-600 text-[12px] font-semibold tracking-widest uppercase">
                Creator Economy
              </span>
            </div>
            <h1 className="text-[#0A1628] text-[38px] md:text-[48px] font-[800] leading-[1.15] tracking-tight mb-6">
              Recurring Global Payouts <br className="hidden md:block" />
              for the Creator Class.
            </h1>
            <p className="text-gray-600 text-[16px] md:text-[18px] leading-[1.7] max-w-[500px]">
              Content knows no borders, but traditional banking does. Managing monthly payouts for creators across 60+ countries requires heavy manual reconciliation, unpredictable FX rates, and complex tax compliance. We are building the infrastructure to automate it all.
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
                src="https://images.unsplash.com/photo-1678227547327-ec5745559b29?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Content creator studio setup" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0A1628]/20 mix-blend-multiply"></div>
              
              {/* Floating UI Element */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl border border-gray-100 shadow-lg">
                <div className="flex justify-between items-center mb-3 border-b border-gray-100 pb-2">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Creator ID: CR_9041X</span>
                  <span className="text-[10px] bg-blue-100 text-blue-700 font-bold px-2 py-0.5 rounded uppercase tracking-wide">Processing</span>
                </div>
                <div className="flex justify-between items-end mt-3">
                  <div>
                    <div className="text-sm text-gray-800 font-medium">Monthly Revenue Share</div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-500">Routing via Local ACH</span>
                      <span className="text-[10px] text-gray-400 border border-gray-200 px-1 rounded">No SWIFT Fees</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-400 line-through mb-0.5">$4,500.00</div>
                    <div className="text-lg font-bold text-[#0A1628]">€4,120.50</div>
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
            Ad-hoc payouts kill creator retention.
          </h2>
          <p className="text-gray-500 text-[16px] md:text-[18px] leading-[1.8]">
            Creators rely on predictable, consistent cash flow to run their businesses. When platforms use standard wire transfers or consumer wallets, payments arrive late, get hit with massive intermediary fees, and lack proper end-of-year tax documentation. This operational drag frustrates creators and ultimately pushes your top talent to competing platforms with better financial infrastructure.
          </p>
        </motion.div>
      </section>

      {/* SECTION 3: DEEP DIVE FEATURES */}
      <section className="bg-white py-20 px-6 md:px-16">
        <div className="max-w-7xl mx-auto space-y-24">
          {CREATOR_FEATURES.map((feature, index) => {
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
            Building a platform for creators?
          </h2>
          <p className="text-blue-200 text-[16px] md:text-[18px] mb-10 leading-relaxed max-w-[500px]">
            We are actively collaborating with creator and content platforms to ensure our early API endpoints perfectly map to recurring payout and revenue-share models.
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