"use client";

import { useState } from "react";
import {
  FaInstagram,
  FaTelegram,
  FaPhone,
  FaMapLocationDot,
} from "react-icons/fa6";

export default function SevaLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-40 border-b border-pink-100">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
              <span className="text-amber-900 font-script text-xl">S</span>
            </div>
            <span className="font-script text-xl text-amber-900">Seva</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 pt-24 pb-12">
        {/* Logo Section */}
        <div className="text-center mb-12">
          <div className="inline-block bg-white rounded-full p-8 shadow-lg mb-6">
            <div className="w-32 h-32 flex items-center justify-center">
              <span className="font-script text-7xl text-amber-900">Seva</span>
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-script text-amber-900 mb-2">
            Seva
          </h1>
        </div>

        {/* Pink Buttons Section */}
        <div className="space-y-3 mb-12">
          <a
            href="https://instagram.com/seva_bridal_premium"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-gradient-to-r from-pink-300 to-pink-200 hover:from-pink-400 hover:to-pink-300 text-black font-bold py-4 px-6 rounded-2xl text-center transition shadow-md hover:shadow-lg flex items-center justify-center gap-2"
          >
            <FaInstagram size={20} /> INSTAGRAM
          </a>

          <a
            href="https://t.me/+998882240220"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-gradient-to-r from-pink-300 to-pink-200 hover:from-pink-400 hover:to-pink-300 text-black font-bold py-4 px-6 rounded-2xl text-center transition shadow-md hover:shadow-lg flex items-center justify-center gap-2"
          >
            <FaTelegram size={20} /> TELEGRAM
          </a>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-pink-200"></div>
          <span className="text-2xl">💍</span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-pink-200"></div>
        </div>

        {/* Contact Section */}
        <div className="space-y-3 mb-12">
          <a
            href="tel:++99888-224-02-20"
            className="block w-full bg-gradient-to-r from-pink-300 to-pink-200 hover:from-pink-400 hover:to-pink-300 text-black font-bold py-4 px-6 rounded-2xl text-center transition shadow-md hover:shadow-lg flex items-center justify-center gap-2"
          >
            <FaPhone size={18} /> +998 88 224 02 20
          </a>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-pink-200"></div>
          <span className="text-2xl">💍</span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-pink-200"></div>
        </div>

        {/* Map Section */}
        {/* Map Section */}
        <div className="rounded-3xl overflow-hidden shadow-xl mb-6">
          <iframe
            width="100%"
            height="400"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://maps.google.com/maps?q=39.776589,64.430866&z=16&output=embed"
          ></iframe>
        </div>

        {/* Map Buttons */}
        <div className="grid grid-cols-2 gap-3 mb-12">
          {/* Google Maps */}
          <a
            href="https://maps.google.com/?q=39.776589,64.430866"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-2xl text-center shadow-md"
          >
            Google Maps
          </a>

          {/* Yandex Navigator */}
          <button
            onClick={() => {
              window.location.href =
                "yandexnavi://build_route_on_map?lat_to=39.776589&lon_to=64.430866";

              setTimeout(() => {
                window.location.href =
                  "https://yandex.com/maps/?rtext=~39.776589,64.430866";
              }, 1200);
            }}
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 px-4 rounded-2xl text-center shadow-md"
          >
            Yandex
          </button>
        </div>
      </div>

      <style jsx>{`
        @import url("https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap");

        .font-script {
          font-family: "Great Vibes", cursive;
        }
      `}</style>
    </div>
  );
}
