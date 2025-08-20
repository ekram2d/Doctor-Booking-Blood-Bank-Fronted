import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-10 pb-6 mt-10">
      <div className="max-w-screen-xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Logo + About */}
        <div>
          <h2 className="text-xl font-bold mb-3">মহামায়া হেলথ</h2>
          <p className="text-sm text-gray-400">
            Mohamaya Health is dedicated to providing top-tier medical care with
            compassion and innovation.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <Link to="/" className="hover:underline">
                হোম | Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:underline">
                আমাদের সম্পর্কে | About
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:underline">
                সেবাসমূহ | Services
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:underline">
                যোগাযোগ | Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Our Services</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>General Checkup</li>
            <li>Emergency Services</li>
            <li>Cardiology</li>
            <li>Telemedicine</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
          <p className="text-sm text-gray-300">
            Mohamaya Health, Chattogram, Bangladesh
          </p>
          <p className="text-sm text-gray-300 mt-1">Phone: +880 1234-567890</p>
          <p className="text-sm text-gray-300 mt-1">
            Email: info@mohamayahealth.com
          </p>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-400">
        © 2024 মহামায়া হেলথ | Mohamaya Health. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
