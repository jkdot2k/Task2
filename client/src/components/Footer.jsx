import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="pt-40">
    <footer className="bg-gradient-to-tr from-cyan-500/20 to-cyan-500/5 px-6 md:px-12 py-10">
      {/* Top Footer */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-10">
        {/* About */}
        <div className="lg:col-span-2">
          <a href="#" className="inline-block">
            <img src={assets.logo} alt="LeadCRM Logo" className="h-13" />
          </a>
          <p className="mt-4 text-gray-700 text-lg">
            LeadCRM is LinkedIn integration tool for your CRM.
          </p>
            <div className="flex gap-3 mt-4">
            <a
                href="#"
                className="bg-cyan-600 w-10 h-10 flex items-center justify-center rounded-full"
            >
                <img src={assets.FF} alt="Facebook" />
            </a>
            <a
                href="#"
                className="bg-cyan-600 w-10 h-10 flex items-center justify-center rounded-full"
            >
                <img src={assets.FX} alt="Twitter" />
            </a>
            <a
                href="#"
                className="bg-cyan-600 w-10 h-10 flex items-center justify-center rounded-full"
            >
                <img src={assets.FL} alt="LinkedIn" />
            </a>
            <a
                href="#"
                className="bg-cyan-600 w-10 h-10 flex items-center justify-center rounded-full"
            >
                <img src={assets.FI} alt="Instagram" />
            </a>
            </div>

        </div>

        {/* Integrations */}
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-4">Integrations</h3>
          <ul className="space-y-3 text-base">
            <li><a href="#" className="hover:text-cyan-600">HubSpot</a></li>
            <li><a href="#" className="hover:text-cyan-600">Salesforce</a></li>
            <li><a href="#" className="hover:text-cyan-600">Pipedrive</a></li>
            <li>
              <a href="#" className="hover:text-cyan-600">Close.io</a>{" "}
              <span className="bg-green-100 border border-white text-green-900 text-xs px-2 py-0.5 rounded-full">Coming Soon</span>
            </li>
            <li>
              <a href="#" className="hover:text-cyan-600">Insightly</a>{" "}
              <span className="bg-green-100 border border-white text-green-900 text-xs px-2 py-0.5 rounded-full">Coming Soon</span>
            </li>
          </ul>
        </div>

        {/* Alternative */}
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-4">Alternative</h3>
          <ul className="space-y-3 text-base">
            <li><a href="#" className="hover:text-cyan-600">Surfe VS LeadCRM</a></li>
            <li><a href="#" className="hover:text-cyan-600">Linkmatch Alternative</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-4">Legal</h3>
          <ul className="space-y-3 text-base">
            <li><a href="#" className="hover:text-cyan-600">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-cyan-600">Terms of Use</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Us</h3>
          <ul className="space-y-3 text-base">
            <li className="flex items-center gap-2">
              <img src={assets.FE} alt="email" className="h-4" />
              <a href="mailto:support@leadcrm.io" className="hover:text-cyan-600">support@leadcrm.io</a>
            </li>
            <li className="flex items-center gap-2">
              <img src={assets.FP} alt="phone" className="h-4" />
              <a href="tel:+12315387466" className="hover:text-cyan-600">+1 231-538-7466</a>
            </li>
            <li className="flex items-center gap-2">
              <img src={assets.FH} alt="help" className="h-4" />
              <a href="#" className="hover:text-cyan-600">Help Center</a>
            </li>
          </ul>
        </div>

        {/* Chrome Extension */}
        <div>
          <a
            href="#"
            className="flex items-center gap-4 bg-neutral-900 text-white px-4 py-3 rounded-xl"
          >
            <img
              src={assets.chromeLogo}
              alt="Chrome Favicon"
              className="bg-white rounded-full p-1 w-10 h-10"
            />
            <div>
              <h4 className="text-base font-normal">Available in</h4>
              <p className="text-base font-medium">Chrome</p>
            </div>
          </a>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="text-center text-gray-600 text-sm">
        <p className="mb-4 max-w-8xl mx-auto">
          Disclaimer : LeadCRM is not endorsed or certified by LinkedIn. All LinkedIn™ logos and trademarks displayed on this tool are property of LinkedIn. LeadCRM is distributed AS IS. Your use of LeadCRM is at your own risk.
        </p>
        <hr className="border-t border-gray-300 mb-4" />
        <p className="text-gray-500 text-xs">Copyright © 2025 LeadCRM. All Rights Reserved.</p>
      </div>
    </footer>
    </div>

  );
};

export default Footer;
