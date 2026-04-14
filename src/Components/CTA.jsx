import { Link } from "react-router-dom";
import { motion } from "motion/react";

export default function FooterCTA() {
  return (
    <section className="bg-[#2563EB] py-20 px-6 md:px-16 w-full">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true, margin: "-50px" }}
        className="max-w-2xl mx-auto text-center"
      >
        {/* Label */}
        <span className="text-blue-200 text-sm font-semibold tracking-widest uppercase mb-4 block">
          Early Access
        </span>

        {/* Heading */}
        <h2 className="text-white text-[28px] md:text-[36px] font-[800] leading-[1.2]">
          <span className="block">PAYVANTA is in development.</span>
          <span className="block">Be first to know when we launch.</span>
        </h2>

        {/* Subtext */}
        <p className="text-blue-100 text-[17px] leading-[1.7] mt-[16px] max-w-[480px] mx-auto">
          We are building payments infrastructure for businesses that move money
          across borders. If that is your problem too - register your interest now
          and we will reach out directly when early access opens.
        </p>

        {/* Buttons Container */}
        <div className="mt-[36px] flex flex-wrap justify-center gap-4">
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.2 }}
            className="flex"
          >
            <Link
              to="/contact"
              className="inline-flex items-center justify-center bg-white text-blue-600 font-semibold rounded-xl px-8 py-4 hover:bg-blue-50 transition-colors w-full md:w-auto"
            >
              Request Early Access
            </Link>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.2 }}
            className="flex"
          >
            <Link
              to="/platform"
              className="inline-flex items-center justify-center border-2 border-white text-white font-semibold rounded-xl px-8 py-4 hover:bg-blue-700 transition-colors w-full md:w-auto"
            >
              See What We're Building &rarr;
            </Link>
          </motion.div>
        </div>

        
      </motion.div>
    </section>
  );
}