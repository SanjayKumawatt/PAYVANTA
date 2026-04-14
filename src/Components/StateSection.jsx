import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";

// Helper component for the counting animation using setInterval as requested
const CountUpStat = ({ target, prefix = "", suffix = "", duration = 1200 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    
    // If target is 0, we just show 0 immediately without animating
    if (target === 0) {
      setCount(0);
      return;
    }

    const intervalTime = 20; // Update every 20ms
    const totalSteps = duration / intervalTime;
    const stepValue = target / totalSteps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep += 1;
      if (currentStep >= totalSteps) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(currentStep * stepValue));
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
};

const TARGET_STATS = [
  
  {
    target: 1,
    prefix: "",
    suffix: " API",
    label: "For Payins & Payouts",
    subtext: "A unified, single-integration architecture handling both directions natively.",
  },
  {
    target: 24,
    prefix: "< ",
    suffix: "h",
    label: "Settlement Target",
    subtext: "Aiming for sub-24h settlement across all major supported currency corridors.",
  },
  {
    target: 0,
    prefix: "",
    suffix: "",
    label: "Vendors to Stitch Together",
    subtext: "Building an end-to-end proprietary infrastructure to eliminate third-party friction.",
  },
];

export default function StatsSection() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="bg-[#0A1628] py-20 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          transition={{ duration: 0.6 }}
          className="text-center flex flex-col items-center"
        >
          <span className="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
            What We're Building Toward
          </span>
          <h2 className="text-white text-[32px] font-bold">
            The Infrastructure Targets
          </h2>
          <p className="text-blue-200 text-[16px] max-w-[600px] mx-auto mt-[12px] leading-relaxed">
            These are the precise engineering benchmarks PAYVANTA is being designed to meet at launch. Rather than marketing claims, these represent our core infrastructural commitments to businesses seeking reliable, seamless cross-border financial operations.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-y-12 gap-x-8 mt-14">
          {TARGET_STATS.map((stat, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`flex flex-col items-center text-center relative ${
                index !== TARGET_STATS.length - 1
                  ? "md:border-r md:border-blue-900"
                  : ""
              }`}
            >
              <div className="text-white text-[48px] font-[800] leading-none mb-3">
                <CountUpStat
                  target={stat.target}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </div>
              <div className="text-blue-300 text-[14px] font-medium mb-1.5">
                {stat.label}
              </div>
              <div className="text-blue-500 text-[12px] max-w-[180px] leading-snug">
                {stat.subtext}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}