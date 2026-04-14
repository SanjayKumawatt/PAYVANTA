import { Link } from "react-router-dom";
import logo from "../assets/logo.png"
export default function Footer() {
  return (
    <footer className="bg-[#0A1628] pt-16 pb-8 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Top section: 4-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* COLUMN 1 - Brand */}
          <div className="md:col-span-1 flex flex-col items-start">
            <Link to="/" className="flex items-center gap-2">
                        <img src={logo} className="h-10" alt="" />
            
              <span className="font-bold text-white text-[20px] tracking-tight">
                PAYVANTA
              </span>
            </Link>

            <p className="text-blue-300 text-sm leading-relaxed mt-3">
              <span className="block">Payments infrastructure.</span>
              <span className="block">In development.</span>
            </p>

            <div className="mt-4 flex flex-col space-y-1">
              <span className="text-blue-400 text-sm">payvantadigital.in</span>
              <a
                href="mailto:touch@payvantadigital.in"
                className="text-blue-400 text-sm hover:text-white transition"
              >
                touch@payvantadigital.in
              </a>
            </div>
          </div>

          {/* COLUMN 2 - Platform */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-widest mb-4">
              Platform
            </h3>
            <nav>
              <Link
                to="/platform"
                className="text-gray-400 hover:text-white text-sm transition block mb-3"
              >
                What We're Building
              </Link>
              <Link
                to="/solutions"
                className="text-gray-400 hover:text-white text-sm transition block mb-3"
              >
                Solutions
              </Link>
              <Link
                to="/developers"
                className="text-gray-400 hover:text-white text-sm transition block mb-3"
              >
                For Developers
              </Link>
            </nav>
          </div>

          {/* COLUMN 3 - Company */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-widest mb-4">
              Company
            </h3>
            <nav>
              <Link
                to="/company"
                className="text-gray-400 hover:text-white text-sm transition block mb-3"
              >
                The Company
              </Link>
              <Link
                to="/contact"
                className="text-gray-400 hover:text-white text-sm transition block mb-3"
              >
                Reach Us
              </Link>
            </nav>
          </div>

          {/* COLUMN 4 - Registered Address */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-widest mb-4">
              Registered Office
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              C/o Shri M A Garud<br />
              Lokmanengar, Parbhani<br />
              Parbhani, Maharashtra<br />
              India - 431401
            </p>

            <div className="mt-3">
              <div className="text-gray-500 text-xs mb-1">For enquiries:</div>
              <a
                href="mailto:touch@payvantadigital.in"
                className="text-blue-400 text-sm hover:text-white transition"
              >
                touch@payvantadigital.in
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR: Divider + Copyright Row */}
        <div className="border-t border-blue-900 mt-12 pt-6 flex justify-between items-center flex-wrap gap-4">
          <p className="text-gray-500 text-xs">
            © 2026 PAYVANTA PAYMENTS SERVICES PRIVATE LIMITED
          </p>
          <Link
            to="/legal"
            className="text-gray-500 text-xs hover:text-white transition"
          >
            Terms & Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}