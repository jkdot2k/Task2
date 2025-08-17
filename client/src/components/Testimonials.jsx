import React from "react";
import { assets } from "../assets/assets"; // update with your actual assets path

const testimonials = [
  {
    text: "Reliable Data Sync I've only had to refresh the extension a couple of times. The multi-contact enrichment is still a huge plus, and support is very responsive.",
    author: "David Fincher",
    source: "On Capterra",
    avatar: assets.AvatarUser1,
    icon: assets.send,
    rating: assets.Star,
  },
  {
    text: "My experience with LeadCRM has been excellent. It has streamlined my workflow, improved lead tracking, and made follow-ups more efficient. The responsive customer support is a big plus. Highly recommend it for reliable lead management!",
    author: "Lillian Williams",
    source: "On Capterra",
    avatar: assets.AvatarUser2,
    icon: assets.send,
    rating: assets.Star,
  },
  {
    text: "Reliable Data Sync I've only had to refresh the extension a couple of times. The multi-contact enrichment is still a huge plus, and support is very responsive.",
    author: "Michael",
    source: "On Capterra",
    avatar: assets.AvatarUser3,
    icon: assets.send,
    rating: assets.Star,
  },
];

const Testimonials = () => {
  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-20">
        {/* Heading */}
        <h2 className="text-xl sm:text-2xl md:text-4xl font-semibold text-[#090f4e] mb-8 sm:mb-10 text-center md:text-left">
          What people are saying about LeadCRM
        </h2>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-[#f9f0f8] border border-[#EDEFFF] rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
            >
              {/* Testimonial Text */}
              <p className="text-sm sm:text-base font-medium text-gray-800 leading-relaxed mb-4">
                {item.text}
              </p>

              {/* Rating */}
              <div className="flex items-center gap-2 sm:gap-3 mb-8">
                <img src={item.icon} alt="icon" className="w-6 h-6 sm:w-8 sm:h-8" />
                {[...Array(5)].map((_, i) => (
                  <img
                    key={i}
                    src={item.rating}
                    alt="rating"
                    className="h-4 sm:h-6"
                  />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-gray-300/50 pt-4">
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full"
                />
                <div>
                  <div className="text-base sm:text-lg font-semibold text-[#090f4e]">
                    {item.author}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-500">{item.source}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
