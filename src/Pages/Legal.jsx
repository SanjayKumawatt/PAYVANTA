export default function LegalPage() {
  return (
    <div className="bg-white min-h-screen py-20 px-6 md:px-16">
      <div className="max-w-3xl mx-auto">
        
        {/* PAGE TITLE */}
        <h1 className="text-[#0A1628] text-[36px] font-[800]">
          TERMS & DATA
        </h1>
        
        {/* DIVIDER */}
        <div className="border-t border-gray-100 my-12"></div>

        {/* CONTENT */}
        <section>
          <h2 className="text-[#0A1628] text-[18px] font-[600] mb-[12px]">
            About This Page
          </h2>
          <p className="text-gray-500 text-[16px] leading-[1.8] mb-[24px]">
            These terms govern your use of payvantadigital.in, operated by PAYVANTA PAYMENTS SERVICES PRIVATE LIMITED. By reading this page, you are not required to accept anything - it is here to be transparent about how this website works and what we do with any information you share with us.
          </p>
        </section>

        <section>
          <h2 className="text-[#0A1628] text-[18px] font-[600] mb-[12px]">
            What We Collect
          </h2>
          <p className="text-gray-500 text-[16px] leading-[1.8] mb-[24px]">
            When you use the contact form on this website, we collect the information you provide - your name, email address, organisation name, and message. We also collect basic, anonymised analytics data such as page visits. We do not use advertising trackers, third-party pixels, or behavioural profiling tools.
          </p>
        </section>

        <section>
          <h2 className="text-[#0A1628] text-[18px] font-[600] mb-[12px]">
            How We Use It
          </h2>
          <p className="text-gray-500 text-[16px] leading-[1.8] mb-[24px]">
            Information submitted through the contact form is used solely to respond to your enquiry. We do not sell, rent, or share your personal data with third parties. Basic analytics data is used only to understand how the website is being used - it is not linked to any individual.
          </p>
        </section>

        <section>
          <h2 className="text-[#0A1628] text-[18px] font-[600] mb-[12px]">
            Data Security
          </h2>
          <p className="text-gray-500 text-[16px] leading-[1.8] mb-[24px]">
            We are committed to applying appropriate security measures to any personal data we hold. As the PAYVANTA platform is currently in development, we will implement and document our full security practices at the time of product launch.
          </p>
        </section>

        <section>
          <h2 className="text-[#0A1628] text-[18px] font-[600] mb-[12px]">
            Your Rights
          </h2>
          <p className="text-gray-500 text-[16px] leading-[1.8] mb-[24px]">
            You may request to view, correct, or delete any personal data we hold about you at any time. To make such a request, write to us at touch@payvantadigital.in. We will respond within 30 days.
          </p>
        </section>

        <section>
          <h2 className="text-[#0A1628] text-[18px] font-[600] mb-[12px]">
            Platform Availability
          </h2>
          <p className="text-gray-500 text-[16px] leading-[1.8] mb-[24px]">
            The PAYVANTA payments platform is currently under development and is not yet available to the public. Nothing on this website constitutes a guarantee of platform availability, launch date, or feature set. We make no warranties regarding the performance or availability of any product described on this site.
          </p>
        </section>

        <section>
          <h2 className="text-[#0A1628] text-[18px] font-[600] mb-[12px]">
            Governing Law
          </h2>
          <p className="text-gray-500 text-[16px] leading-[1.8] mb-[24px]">
            This page and your use of payvantadigital.in are governed by the laws of India. Any disputes arising from your use of this website shall be subject to the exclusive jurisdiction of the courts in Parbhani, Maharashtra.
          </p>
        </section>

        {/* BOTTOM OF PAGE */}
        <div className="border-t border-gray-100 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm mb-1">
            PAYVANTA PAYMENTS SERVICES PRIVATE LIMITED · payvantadigital.in · touch@payvantadigital.in
          </p>
          <p className="text-gray-400 text-sm">
            C/o Shri M A Garud, Lokmanengar, Parbhani, Maharashtra - 431401
          </p>
        </div>

      </div>
    </div>
  );
}