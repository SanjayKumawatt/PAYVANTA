import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Globe, Zap, FlaskConical, ArrowRight, Code2 } from "lucide-react";

const API_FEATURES = [
  {
    icon: Globe,
    title: "RESTful Architecture",
    image: "https://plus.unsplash.com/premium_vector-1762488285288-ac0be9635180?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text: "Designed around standard HTTP verbs with consistent, predictable response structures. Every endpoint will follow the same conventions - no surprises across resources.",
    extendedText: "We are building the API to support strict idempotency keys to prevent duplicate transactions during network failures, along with clear, standardized error codes. Pagination, filtering, and rate-limiting will follow industry-standard practices, ensuring your integration remains resilient at scale."
  },
  {
    icon: Zap,
    title: "Webhook Support",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    text: "Event-driven updates for every payment state change - initiated, processing, settled, failed. No polling required. Your system will know the moment something changes.",
    extendedText: "All webhooks will be cryptographically signed, allowing you to verify that events genuinely originated from PAYVANTA. We are also building in robust automated retry logic with exponential backoff, ensuring you never miss a critical state transition even if your server experiences temporary downtime."
  },
  {
    icon: FlaskConical,
    title: "Sandbox Environment",
    image: "https://images.unsplash.com/photo-1748345952129-3bdd7d39f155?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text: "A full test environment will be available before any production access is granted. Build and break things safely before going live.",
    extendedText: "The sandbox will mirror the production environment exactly, complete with mock routing networks. You will be able to intentionally trigger specific failure states (like insufficient funds or compliance holds) using test card numbers and simulated bank accounts to ensure your error-handling logic is bulletproof."
  }
];

export default function Developers() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="bg-white min-h-screen pt-20">
      
      {/* SECTION 1: HERO */}
      <section className="bg-[#0A1628] py-24 px-6 md:px-16 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="max-w-3xl mx-auto mt-8"
        >
          <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
            Developer Platform
          </span>
          <h1 className="text-white text-[36px] md:text-[44px] font-[800] max-w-[600px] mx-auto leading-[1.1] tracking-tight">
            The API Documentation Is Coming.
          </h1>
          <p className="text-blue-200 text-[16px] md:text-[18px] leading-[1.7] max-w-[540px] mx-auto mt-6">
            PAYVANTA's developer platform is in active development. We are designing the API to be clean, versioned, and predictable - built by developers, for developers. Register interest to get early documentation when it is ready.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-blue-600 font-semibold rounded-xl px-8 py-4 mt-8 hover:bg-blue-50 transition-colors"
          >
            Register Developer Interest <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>

      {/* SECTION 2: API FEATURES */}
      <section className="bg-white py-20 px-6 md:px-16">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#0A1628] text-[30px] font-bold text-center mb-16 tracking-tight"
          >
            What the API Is Being Designed For
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {API_FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col items-start group"
                >
                  {/* Image Block */}
                  <div className="w-full aspect-[16/9] rounded-xl overflow-hidden bg-gray-100 mb-6 relative">
                    <img 
                      src={feature.image} 
                      alt={feature.title} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#0A1628]/20 mix-blend-multiply"></div>
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-2 rounded-lg shadow-sm">
                      <Icon size={24} className="text-blue-600" />
                    </div>
                  </div>

                  {/* Text Content */}
                  <h3 className="text-[#0A1628] text-[20px] font-[600] mb-3">
                    {feature.title}
                  </h3>
                  <div className="text-gray-500 text-[15px] leading-[1.7] space-y-3">
                    <p>{feature.text}</p>
                    <p>{feature.extendedText}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: MOCK CODE BLOCK */}
      <section className="bg-[#0F172A] py-20 px-6 md:px-16">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="w-full md:w-5/12"
          >
            <div className="flex items-center gap-3 mb-4">
              <Code2 className="text-blue-400" size={28} />
              <h2 className="text-white text-[26px] font-bold">What a Response Will Look Like</h2>
            </div>
            <p className="text-slate-400 text-[15px] leading-relaxed mb-6">
              This is an illustrative sample of a transaction response from the upcoming PAYVANTA API. We are building the schema to be comprehensive, ensuring you have total visibility into fees, routing metadata, and exact settlement timelines.
            </p>
            <p className="text-slate-500 text-[13px] border-l-2 border-slate-700 pl-3 italic">
              Exact schema is subject to change before launch. The final OpenAPI specification will be shared exclusively with registered developers.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-7/12"
          >
            <div className="bg-[#1E293B] rounded-2xl p-6 md:p-8 shadow-2xl border border-slate-700/50 overflow-x-auto">
              <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <pre className="font-mono text-[13px] leading-relaxed tracking-wide">
                <code>
                  <span className="text-slate-400">{"{"}</span>{"\n"}
                  {"  "}<span className="text-blue-300">"transaction_id"</span><span className="text-slate-400">: </span><span className="text-green-300">"pvt_7x9ab3kc"</span><span className="text-slate-400">,</span>{"\n"}
                  {"  "}<span className="text-blue-300">"object"</span><span className="text-slate-400">: </span><span className="text-green-300">"transfer"</span><span className="text-slate-400">,</span>{"\n"}
                  {"  "}<span className="text-blue-300">"status"</span><span className="text-slate-400">: </span><span className="text-green-300">"processing"</span><span className="text-slate-400">,</span>{"\n"}
                  {"  "}<span className="text-blue-300">"amount"</span><span className="text-slate-400">: </span><span className="text-amber-300">125000</span><span className="text-slate-400">,</span>{"\n"}
                  {"  "}<span className="text-blue-300">"currency"</span><span className="text-slate-400">: </span><span className="text-green-300">"INR"</span><span className="text-slate-400">,</span>{"\n"}
                  {"  "}<span className="text-blue-300">"fee_details"</span><span className="text-slate-400">: {"{"}</span>{"\n"}
                  {"    "}<span className="text-blue-300">"amount"</span><span className="text-slate-400">: </span><span className="text-amber-300">150</span><span className="text-slate-400">,</span>{"\n"}
                  {"    "}<span className="text-blue-300">"currency"</span><span className="text-slate-400">: </span><span className="text-green-300">"INR"</span><span className="text-slate-400">,</span>{"\n"}
                  {"    "}<span className="text-blue-300">"type"</span><span className="text-slate-400">: </span><span className="text-green-300">"platform_fee"</span>{"\n"}
                  {"  "}<span className="text-slate-400">{"},"}</span>{"\n"}
                  {"  "}<span className="text-blue-300">"payee_reference"</span><span className="text-slate-400">: </span><span className="text-green-300">"redacted@example.com"</span><span className="text-slate-400">,</span>{"\n"}
                  {"  "}<span className="text-blue-300">"destination_country"</span><span className="text-slate-400">: </span><span className="text-green-300">"IN"</span><span className="text-slate-400">,</span>{"\n"}
                  {"  "}<span className="text-blue-300">"rail"</span><span className="text-slate-400">: </span><span className="text-green-300">"IMPS"</span><span className="text-slate-400">,</span>{"\n"}
                  {"  "}<span className="text-blue-300">"metadata"</span><span className="text-slate-400">: {"{"}</span>{"\n"}
                  {"    "}<span className="text-blue-300">"order_id"</span><span className="text-slate-400">: </span><span className="text-green-300">"ord_99214A"</span>{"\n"}
                  {"  "}<span className="text-slate-400">{"},"}</span>{"\n"}
                  {"  "}<span className="text-blue-300">"initiated_at"</span><span className="text-slate-400">: </span><span className="text-green-300">"2026-03-15T10:42:00Z"</span><span className="text-slate-400">,</span>{"\n"}
                  {"  "}<span className="text-blue-300">"estimated_settlement"</span><span className="text-slate-400">: </span><span className="text-green-300">"2026-03-15T11:10:00Z"</span>{"\n"}
                  <span className="text-slate-400">{"}"}</span>
                </code>
              </pre>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 4: REGISTER CTA */}
      <section className="bg-[#EFF6FF] py-20 px-6 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-[#0A1628] text-[30px] font-bold mb-4 tracking-tight">
            Get Early API Access
          </h2>
          <p className="text-gray-500 text-[16px] max-w-[480px] mx-auto leading-relaxed">
            We are onboarding a select, small group of developers before public launch to help shape the final endpoints. Register interest and we will send documentation as it becomes available.
          </p>
          
          <a href="mailto:touch@payvantadigital.in" className="text-blue-600 font-medium text-[18px] block mt-6 mb-8 hover:underline">
            touch@payvantadigital.in
          </a>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl px-8 py-4 transition-colors shadow-sm hover:shadow-md"
          >
            Register Developer Interest <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>

    </div>
  );
}