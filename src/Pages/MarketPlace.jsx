import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Store, GitMerge, Lock, PieChart, ArrowRight, ShieldAlert } from "lucide-react";

const MARKETPLACE_FEATURES = [
  {
    icon: GitMerge,
    badge: "Split Routing",
    title: "Native Split-Payment Logic",
    text: "Most payment gateways are built for simple 1-to-1 e-commerce. When a buyer purchases from three different sellers in a single cart, marketplace operators are forced to accept the full amount, hold the liability, and manually initiate three separate wire transfers later.",
    extendedText: "PAYVANTA is engineering native split-payment infrastructure at the API level. A single inbound payload from a buyer will be programmatically split and routed to multiple seller accounts. The system will handle the complex multi-party routing behind the scenes, ensuring sellers get paid their exact share automatically, without your finance team acting as a manual clearinghouse.",
    image: "https://plus.unsplash.com/premium_photo-1685284067427-b9019667a008?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    icon: Lock,
    badge: "Trust & Safety",
    title: "Programmable Escrow Holds",
    text: "Trust is the currency of any marketplace. Buyers need assurance that funds are secure until goods or services are delivered, while sellers need a guarantee that the buyer has actually paid.",
    extendedText: "We are building programmable escrow capabilities directly into the transaction lifecycle. The API will allow platforms to securely hold buyer funds in a regulatory-compliant state. Funds will only be released to the seller when specific programmatic conditions are met-such as delivery confirmation, milestone approval, or the expiration of a predefined dispute window. This protects both sides of the transaction while keeping your platform out of regulatory gray areas.",
    image: "https://images.unsplash.com/photo-1633158829585-23ba8f7c8caf?auto=format&fit=crop&w=1000&q=80"
  },
  {
    icon: PieChart,
    badge: "Revenue Operations",
    title: "Automated Platform Fee Extraction",
    text: "Calculating your platform's take-rate, fixed transaction fees, and variable taxes via end-of-month spreadsheet reconciliation is a severe operational drag that prevents marketplaces from scaling efficiently.",
    extendedText: "PAYVANTA's engine is designed to seamlessly extract your platform fees at the exact moment of the transaction. Whether your monetization model uses flat fees, dynamic percentages, or tiered commissions based on seller volume, the routing logic will cleanly deduct your revenue and settle it directly into your corporate account, while sending the exact net balance to the seller.",
    image: "https://images.unsplash.com/photo-1709534486708-fb8f94150d0a?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];

export default function Marketplaces() {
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
              <Store size={18} className="text-blue-600" />
              <span className="text-blue-600 text-[12px] font-semibold tracking-widest uppercase">
                Marketplaces
              </span>
            </div>
            <h1 className="text-[#0A1628] text-[38px] md:text-[48px] font-[800] leading-[1.15] tracking-tight mb-6">
              Infrastructure Built <br className="hidden md:block" />
              for the Marketplace Model.
            </h1>
            <p className="text-gray-600 text-[16px] md:text-[18px] leading-[1.7] max-w-[500px]">
              Modern marketplaces facilitate complex multi-party transactions. Traditional payment gateways were built for simple e-commerce. We are engineering PAYVANTA to handle split payouts, escrow flows, and fee extraction natively.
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
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80" 
                alt="Marketplace transaction concept" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0A1628]/20 mix-blend-multiply"></div>
              
              {/* Floating UI Element */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl border border-gray-100 shadow-lg">
                <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-3">
                  <span className="text-xs font-bold text-[#0A1628] tracking-wide">ORDER_882A</span>
                  <span className="text-[10px] bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded">Paid: ₹15,000</span>
                </div>
                
                {/* Simulated Split Flow */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[12px]">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                      <span className="text-gray-600 font-medium">Platform Fee (10%)</span>
                    </div>
                    <span className="font-semibold text-[#0A1628]">₹1,500</span>
                  </div>
                  <div className="flex justify-between items-center text-[12px]">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div>
                      <span className="text-gray-600 font-medium">Seller A (Held in Escrow)</span>
                    </div>
                    <span className="font-semibold text-[#0A1628]">₹8,500</span>
                  </div>
                  <div className="flex justify-between items-center text-[12px]">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div>
                      <span className="text-gray-600 font-medium">Seller B (Settled)</span>
                    </div>
                    <span className="font-semibold text-[#0A1628]">₹5,000</span>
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
            Gateways force you into regulatory danger.
          </h2>
          <p className="text-gray-500 text-[16px] md:text-[18px] leading-[1.8]">
            When you use a standard payment gateway for a marketplace, funds flow directly into your platform's primary bank account. You then manually disperse funds to sellers later. Not only is this highly inefficient, but it fundamentally breaks regulatory compliance, pulling your platform into stringent money-transmission and liability laws. The infrastructure must handle the split before it hits your ledger.
          </p>
        </motion.div>
      </section>

      {/* SECTION 3: DEEP DIVE FEATURES */}
      <section className="bg-white py-20 px-6 md:px-16">
        <div className="max-w-7xl mx-auto space-y-24">
          {MARKETPLACE_FEATURES.map((feature, index) => {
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
            Operating a multi-vendor marketplace?
          </h2>
          <p className="text-blue-200 text-[16px] md:text-[18px] mb-10 leading-relaxed max-w-[500px]">
            We are actively collaborating with marketplace operators to ensure our early split-payment and escrow API endpoints perfectly map to real-world commercial flows.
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