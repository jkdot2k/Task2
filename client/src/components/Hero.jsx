import { Star } from "lucide-react";
import { assets } from "../assets/assets"; // your images

const Hero = () => {
  return (
    <section
      className="text-center px-4 md:px-20 py-10 bg-cover bg-center relative"
      style={{ backgroundImage: `url(${assets.hero})` }} // hero background image
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/80"></div>

      {/* Content */}
      <div className="relative z-10">
        {/* Top Badge */}
        <div className="inline-block px-4 md:px-6 py-2 rounded-full bg-white shadow-md border text-gray-700 text-xs md:text-sm font-medium mb-6">
          🚀 Thousands of Professionals using LeadCRM
        </div>

        {/* Main Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-gray-900 leading-snug">
          LinkedIn CRM Integration <br className="hidden sm:block" />
          Capture, Sync and Enrich in{" "}
          <span className="text-sky-600 relative inline-block">
            Both Ways
            <span className="absolute left-0 bottom-0 w-full h-1 bg-yellow-400"></span>
          </span>
        </h1>

        {/* Subtext */}
        <p className="mt-5 text-gray-700 text-sm sm:text-base md:text-lg max-w-md md:max-w-xl mx-auto">
          Automatically sync LinkedIn prospects to your CRM and overlay existing
          CRM contacts on LinkedIn profiles. Complete bi-directional integration
          with HubSpot, Salesforce, and Pipedrive.
        </p>

        {/* CRM Integrations */}
        <div className="flex justify-center mt-8">
          <div className="flex items-center gap-3 sm:gap-5 px-4 sm:px-5 py-4 rounded-xl text-gray-800 font-medium w-full max-w-[320px] bg-gradient-to-r from-sky-400 via-purple-400 to-pink-400">
            <span className="text-white font-semibold text-sm sm:text-base">Works with</span>
            <div className="flex items-center gap-2 sm:gap-3">
              <img
                src={assets.HV1}
                alt="Hubspot"
                className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-orange-500 p-1.5"
              />
              <img
                src={assets.HV2}
                alt="Pipedrive"
                className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-green-700 p-1.5"
              />
              <img
                src={assets.HV3}
                alt="Salesforce"
                className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-white p-1.5"
              />
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="flex justify-center gap-8 sm:gap-20 mt-6 flex-wrap">
          {/* Chrome Badge */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-2 bg-white rounded-xl shadow-md">
              <img src={assets.chromeb} alt="Chrome" className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 stroke-yellow-400" />
              ))}
            </div>
            <span className="ml-1 sm:ml-2 font-medium text-[#0A0A45] text-sm sm:text-base">
              5/5
            </span>
          </div>

          {/* Capterra Badge */}
          <div className="flex items-center gap-2 sm:gap-3 mt-4 sm:mt-0">
            <div className="p-2 bg-white rounded-xl shadow-md">
              <img src={assets.send} alt="Capterra" className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 stroke-yellow-400" />
              ))}
            </div>
            <span className="ml-1 sm:ml-2 font-medium text-[#0A0A45] text-sm sm:text-base">
              5/5
            </span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 mt-10">
          <button className="flex items-center justify-between w-full sm:w-64 px-4 py-3 rounded-2xl bg-[#2C2C2C] text-white hover:bg-gray-800 transition shadow-md">
            <div className="flex flex-col text-left ">
              <span className="text-xs sm:text-sm text-gray-300">Available in</span>
              <span className="text-sm sm:text-lg font-semibold">Chrome Web Store</span>
            </div>
            <div className="ml-4 bg-white rounded-full p-2">
              <img
                src={assets.chromeLogo}
                alt="Chrome Web Store"
                className="h-5 w-5 sm:h-6 sm:w-6"
              />
            </div>
          </button>

          <button className="px-6 py-3 rounded-lg bg-lime-400 text-white font-semibold hover:bg-lime-500 transition w-full sm:w-auto">
            Get a Free Trial Now!
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
