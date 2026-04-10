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
          <div className="text-sm text-gray-600">cafe & bakery</div>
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
          <p className="text-gray-600 text-lg">café & bakery by V.M</p>
        </div>

        {/* Pink Buttons Section */}
        <div className="space-y-3 mb-12">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-gradient-to-r from-pink-300 to-pink-200 hover:from-pink-400 hover:to-pink-300 text-black font-bold py-4 px-6 rounded-2xl text-center transition shadow-md hover:shadow-lg flex items-center justify-center gap-2"
          >
            <FaInstagram size={20} /> INSTAGRAM
          </a>

          <a
            href="https://t.me"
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
          <span className="text-2xl">🎂</span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-pink-200"></div>
        </div>

        {/* Contact Section */}
        <div className="space-y-3 mb-12">
          <a
            href="tel:+998907102939"
            className="block w-full bg-gradient-to-r from-pink-300 to-pink-200 hover:from-pink-400 hover:to-pink-300 text-black font-bold py-4 px-6 rounded-2xl text-center transition shadow-md hover:shadow-lg flex items-center justify-center gap-2"
          >
            <FaPhone size={18} /> +998 90 710 29 39
          </a>

          <a
            href="tel:+998917122939"
            className="block w-full bg-gradient-to-r from-pink-300 to-pink-200 hover:from-pink-400 hover:to-pink-300 text-black font-bold py-4 px-6 rounded-2xl text-center transition shadow-md hover:shadow-lg flex items-center justify-center gap-2"
          >
            <FaPhone size={18} /> +998 91 712 29 39
          </a>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-pink-200"></div>
          <span className="text-2xl">🎂</span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-pink-200"></div>
        </div>

        {/* Map Section */}
        <div className="rounded-3xl overflow-hidden shadow-xl mb-8">
          <iframe
            width="100%"
            height="400"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.5432547896!2d64.430866!3d39.776589!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1sSeva%20Cafe%20Bakery!2s39.776589%2C64.430866!5e0!3m2!1sen!2sus!4v1712769600000"
          ></iframe>
        </div>

        {/* Footer */}
        <div className="text-center text-gray-600 py-8 border-t border-pink-200">
          <p className="font-script text-3xl text-amber-900 mb-2">Seva</p>
          <p className="text-sm">Fayzobod Street, Tashkent</p>
          <p className="text-xs text-gray-500 mt-4">
            © 2024 Seva Café & Bakery
          </p>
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
