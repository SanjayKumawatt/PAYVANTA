import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Users, Globe, FileCheck, Zap, ArrowRight, ShieldAlert } from "lucide-react";

const GIG_FEATURES = [
  {
    icon: Zap,
    badge: "Bulk Disbursements",
    title: "One API Call, Hundreds of Payouts",
    text: "Gig platforms currently waste countless hours uploading manual CSV files to different banking portals based on the worker's geography. This creates massive operational bottlenecks and introduces severe human error risks.",
    extendedText: "PAYVANTA is engineering a Bulk Disbursement API designed specifically for high-volume platform payouts. Your system will be able to trigger a single payload containing thousands of mixed-currency payout instructions. Our engine will dynamically parse, batch, and route these payments to the respective local clearing houses - eliminating the need for your finance team to manually orchestrate geographical payment batches.",
    image: "https://plus.unsplash.com/premium_photo-1726711295606-6d93430b99ef?q=80&w=850&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    icon: FileCheck,
    badge: "Automated Compliance",
    title: "Embedded Tax & Withholding Logic",
    text: "Paying independent contractors across borders means navigating a labyrinth of local tax laws. Failing to withhold the correct amounts or generate the right end-of-year tax forms exposes the platform to immense regulatory liability.",
    extendedText: "We are building compliance directly into the payout flow. Before any funds are cleared, the PAYVANTA engine will evaluate the payee's jurisdiction, calculate required tax withholdings dynamically, and ensure the net payout is perfectly accurate. Furthermore, the platform is designed to automatically generate and store the necessary local tax declarations, removing the compliance burden entirely from your operations team.",
    image: "https://images.unsplash.com/photo-1746712241488-063527d5e3e8?q=80&w=726&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    icon: Globe,
    badge: "Local Rails",
    title: "Bypassing the SWIFT Network",
    text: "Traditional wire transfers are fundamentally broken for the gig economy. A $50 payment to a freelance designer in Indonesia can easily lose $25 to intermediary bank fees, arriving three days late and frustrating your workforce.",
    extendedText: "Our infrastructure will bypass traditional SWIFT wires wherever possible. By integrating deeply with local payout networks across target corridors, PAYVANTA will push funds directly to local bank accounts, mobile wallets, and regional payment IDs. This approach is being designed to ensure contractors receive their full earnings with near-instant settlement times, radically improving platform retention.",
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1000&q=80"
  }
];

export default function GigPlatforms() {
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
              <Users size={18} className="text-blue-600" />
              <span className="text-blue-600 text-[12px] font-semibold tracking-widest uppercase">
                Gig & Freelance Platforms
              </span>
            </div>
            <h1 className="text-[#0A1628] text-[38px] md:text-[48px] font-[800] leading-[1.15] tracking-tight mb-6">
              Mass Payouts Built <br className="hidden md:block" />
              for the Global Workforce.
            </h1>
            <p className="text-gray-600 text-[16px] md:text-[18px] leading-[1.7] max-w-[500px]">
              Managing 1,000+ freelancers across 50 countries means 50 different tax rules, unpredictable intermediary fees, and massive reconciliation headaches. PAYVANTA is being built to automate the entire disbursement lifecycle for the modern gig economy.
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
                src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1000&q=80" 
                alt="Global workforce" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0A1628]/20 mix-blend-multiply"></div>
              
              {/* Floating UI Element */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl border border-gray-100 shadow-lg">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Batch Disbursement</span>
                  <span className="text-[10px] bg-blue-100 text-blue-700 font-bold px-2 py-0.5 rounded">Processing</span>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-sm text-gray-800 font-medium">Batch_044_Global</div>
                    <div className="text-xs text-gray-500 mt-1">412 Payees • 12 Currencies</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-[#0A1628]">₹18,45,000</div>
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
            The Current State of Gig Payouts is Broken
          </h2>
          <p className="text-gray-500 text-[16px] md:text-[18px] leading-[1.8]">
            Today, platforms are forced to rely on legacy banking portals and generic gateways. This results in failed payments due to formatting errors, massive FX markups hidden in intermediary transfers, and finance teams spending the first week of every month manually reconciling returned wires. Scaling a platform globally is impossible when your payout infrastructure requires constant human intervention.
          </p>
        </motion.div>
      </section>

      {/* SECTION 3: DEEP DIVE FEATURES */}
      <section className="bg-white py-20 px-6 md:px-16">
        <div className="max-w-7xl mx-auto space-y-24">
          {GIG_FEATURES.map((feature, index) => {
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
            Building a platform for independent workers?
          </h2>
          <p className="text-blue-200 text-[16px] md:text-[18px] mb-10 leading-relaxed max-w-[500px]">
            We are actively collaborating with gig and freelance platforms to ensure our early API endpoints perfectly map to real-world payout models. Let's discuss your specific routing requirements.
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