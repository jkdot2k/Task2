import { CheckCircle, XCircle } from "lucide-react";
import { assets } from "../assets/assets";

export default function LeadCRMComparison() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Heading */}
      <h2 className="text-center text-2xl md:text-3xl font-semibold mb-12">
        Every LinkedIn Prospector faces these daily challenges
      </h2>

      {/* Comparison Cards */}
      <div className="grid md:grid-cols-2 gap-10 items-start">
        {/* Without LeadCRM */}
        <div className="bg-red-50 border border-red-200 rounded-2xl shadow-md overflow-hidden">
          {/* Screenshot */}
          <div className="bg-red-100 p-4">
            <img src={assets.withoutImg} alt="Without LeadCRM" className="rounded-lg" />
          </div>

          {/* Content */}
<div className="p-6">
  <h3 className="text-xl font-bold text-red-600 mb-4">
    Without LeadCRM
  </h3>
  <ul className="space-y-6 text-sm text-gray-700">
    {/* 1st Item */}
    <li className="flex items-start gap-2">
      <XCircle className="w-5 h-5 text-red-500 mt-0.5" />
      <div>
        <div className="flex items-center gap-2">
          <span className="font-semibold">Manual Data Entry</span>
          <span className="text-xs text-red-500 bg-red-100 px-2 py-0.5 rounded-full">
            3+ Hours wasted daily
          </span>
        </div>
        <p className="text-gray-600">
          Copying LinkedIn contacts to CRM manually plus losing conversation history
        </p>
      </div>
    </li>

    {/* 2nd Item */}
    <li className="flex items-start gap-2">
      <XCircle className="w-5 h-5 text-red-500 mt-0.5" />
      <div>
        <div className="flex items-center gap-2">
          <span className="font-semibold">Incomplete Data</span>
          <span className="text-xs text-orange-500 bg-orange-100 px-2 py-0.5 rounded-full">
            60% Data Incomplete
          </span>
        </div>
        <p className="text-gray-600">
          LinkedIn profiles missing Email and Phones from 700M+ Database
        </p>
      </div>
    </li>

    {/* 3rd Item */}
    <li className="flex items-start gap-2">
      <XCircle className="w-5 h-5 text-red-500 mt-0.5" />
      <div>
        <div className="flex items-center gap-2">
          <span className="font-semibold">No CRM Visibility</span>
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
            Zero context available
          </span>
        </div>
        <p className="text-gray-600">
          Can’t see existing CRM contacts when browsing LinkedIn profiles
        </p>
      </div>
    </li>

    {/* 4th Item */}
    <li className="flex items-start gap-2">
      <XCircle className="w-5 h-5 text-red-500 mt-0.5" />
      <div>
        <div className="flex items-center gap-2">
          <span className="font-semibold">Limited Productivity</span>
          <span className="text-xs text-purple-500 bg-purple-100 px-2 py-0.5 rounded-full">
            No smart assistance
          </span>
        </div>
        <p className="text-gray-600">
          Writing messages manually plus no AI assistant for reply, Invite or comments.
        </p>
      </div>
    </li>
  </ul>
</div>
</div>


        {/* With LeadCRM */}
{/* With LeadCRM */}
<div className="bg-white border rounded-2xl shadow-md overflow-hidden">
  {/* Screenshot */}
  <div className="bg-green-50 p-4">
    <img src={assets.withImg} alt="With LeadCRM" className="rounded-lg" />
  </div>

  {/* Content */}
  <div className="p-6">
    {/* Title + Badge */}
    <div className="flex items-center gap-2 mb-4">
      <h3 className="text-xl font-bold text-green-600">With LeadCRM</h3>
      <span className="text-xs text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
        4+ Hours/day Saved
      </span>
    </div>

    {/* Features */}
    <ul className="space-y-6 text-sm text-gray-700">
      <li className="flex items-start gap-2">
        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
        <div>
          <span className="font-semibold">Complete Bi-Directional Sync</span>
          <p className="text-gray-600">
            Automatically sync contacts, messages, and notes between LinkedIn and your CRM in real time.
          </p>
        </div>
      </li>

      <li className="flex items-start gap-2">
        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
        <div>
          <span className="font-semibold">700M+ Contacts + Enrichment</span>
          <p className="text-gray-600">
            Get verified emails and phone numbers from a vast global database.
          </p>
        </div>
      </li>

      <li className="flex items-start gap-2">
        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
        <div>
          <span className="font-semibold">CRM Overlay on LinkedIn</span>
          <p className="text-gray-600">
            See full CRM insights directly on LinkedIn profiles without switching tabs.
          </p>
        </div>
      </li>

      <li className="flex items-start gap-2">
        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
        <div>
          <span className="font-semibold">AI Response + Templates + Bulk Exports</span>
          <p className="text-gray-600">
            Save time with AI-crafted replies, pre-built templates, and one-click exports.
          </p>
        </div>
      </li>
    </ul>
  </div>
</div>

      </div>

      {/* CTA Section */}
      <div className="text-center mt-12">
        <button className="bg-green-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-600 transition">
          Start Using LeadCRM Now
        </button>
        <p className="text-green-600 mt-4 font-medium italic">
          Save 90+ hours every Month
        </p>
      </div>
    </div>
  );
}
