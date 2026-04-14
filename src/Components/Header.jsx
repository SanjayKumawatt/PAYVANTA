import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronDown, Users, Store, Rss, Building2 } from "lucide-react";
import logo from "../assets/logo.png"

// Updated Navigation Items with Dropdown Data
const NAV_ITEMS = [
  { label: "What We're Building", path: "/platform" },
  {
    label: "Solutions",
    path: "/solutions",
    dropdown: [
      {
        label: "Gig & Freelance",
        subLabel: "Mass payouts & tax logic",
        path: "/gig",
        icon: Users,
      },
      {
        label: "Marketplaces",
        subLabel: "Split payments & escrow",
        path: "/marketplaces",
        icon: Store,
      },
      {
        label: "Creator Economy",
        subLabel: "Recurring global payouts",
        path: "/creators",
        icon: Rss,
      },
      {
        label: "Enterprise Payroll",
        subLabel: "Multi-currency disbursement",
        path: "/enterprise",
        icon: Building2,
      },
    ],
  },
  { label: "For Developers", path: "/developers" },
  { label: "The Company", path: "/company" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSolutionsDropdownOpen, setIsSolutionsDropdownOpen] = useState(false);
  const [isMobileSolutionsOpen, setIsMobileSolutionsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => {
    setIsMobileMenuOpen(false);
    setIsMobileSolutionsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-colors duration-300 ${
        isScrolled
          ? "bg-white shadow-sm border-b border-gray-100"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1" onClick={closeMenu}>
            <img src={logo} className="h-10" alt="" />
            <span className="font-bold tracking-tight text-[#0A1628] text-xl">
              PAYVANTA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex h-full items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.path}
                className="relative h-full flex items-center"
                onMouseEnter={() => item.dropdown && setIsSolutionsDropdownOpen(true)}
                onMouseLeave={() => item.dropdown && setIsSolutionsDropdownOpen(false)}
              >
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-1 h-full text-sm font-medium transition-colors border-b-2 mt-[2px] ${
                      isActive
                        ? "border-blue-600 text-blue-600"
                        : "border-transparent text-gray-600 hover:text-blue-600"
                    }`
                  }
                >
                  {item.label}
                  {item.dropdown && (
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        isSolutionsDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </NavLink>

                {/* Desktop Dropdown Menu */}
                {item.dropdown && (
                  <AnimatePresence>
                    {isSolutionsDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-[80px] left-1/2 -translate-x-1/2 w-[320px] bg-white border border-gray-100 rounded-2xl shadow-xl overflow-hidden py-3 z-50"
                      >
                        {item.dropdown.map((subItem) => {
                          const Icon = subItem.icon;
                          return (
                            <Link
                              key={subItem.path}
                              to={subItem.path}
                              onClick={() => setIsSolutionsDropdownOpen(false)}
                              className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors group"
                            >
                              <div className="bg-blue-50 p-2 rounded-lg text-blue-600 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                <Icon size={18} />
                              </div>
                              <div className="flex flex-col">
                                <span className="text-[14px] font-semibold text-[#0A1628] leading-tight mb-0.5">
                                  {subItem.label}
                                </span>
                                <span className="text-[12px] text-gray-500">
                                  {subItem.subLabel}
                                </span>
                              </div>
                            </Link>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              className="hidden md:inline-flex bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-5 py-2 text-sm font-medium transition-colors"
            >
              Request Early Access
            </Link>

            <button
              className="md:hidden p-2 text-gray-600 hover:text-blue-600 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-white border-b border-gray-100 shadow-lg"
          >
            <div className="px-4 pt-2 pb-6 flex flex-col space-y-2">
              {NAV_ITEMS.map((item) => (
                <div key={item.path}>
                  {item.dropdown ? (
                    // Mobile Accordion for Solutions
                    <>
                      <button
                        onClick={() => setIsMobileSolutionsOpen(!isMobileSolutionsOpen)}
                        className="flex w-full items-center justify-between px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-blue-600 hover:bg-gray-50 transition-colors"
                      >
                        {item.label}
                        <ChevronDown
                          size={18}
                          className={`transition-transform duration-200 ${
                            isMobileSolutionsOpen ? "rotate-180 text-blue-600" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {isMobileSolutionsOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden flex flex-col pl-6 space-y-1 mt-1"
                          >
                            {item.dropdown.map((subItem) => (
                              <Link
                                key={subItem.path}
                                to={subItem.path}
                                onClick={closeMenu}
                                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors"
                              >
                                <subItem.icon size={16} />
                                {subItem.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    // Standard Mobile Nav Link
                    <NavLink
                      to={item.path}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                          isActive
                            ? "text-blue-600 bg-blue-50"
                            : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  )}
                </div>
              ))}
              
              <div className="pt-4 px-3">
                <Link
                  to="/contact"
                  onClick={closeMenu}
                  className="flex w-full justify-center bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-5 py-3 text-sm font-medium transition-colors"
                >
                  Request Early Access
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}