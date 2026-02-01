import React from "react";

const Footer = () => {
  return (
    <footer className="bg-white mt-32">
      <div className="mx-auto px-4 py-12 border-t border-gray-400/60">

        <div className="flex flex-col sm:flex-row justify-between gap-10 text-sm text-gray-600">
          
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Get in touch
            </h3>
            <ul className="space-y-1">
              <li>📞 +1 000 000 0000</li>
              <li>📧 greatstackdev@gmail.com</li>
              <li className="hover:text-black cursor-pointer transition">
                Instagram
              </li>
            </ul>
          </div>

          <div className="text-gray-400 sm:text-right">
            Built with React · Redux · WebSocket
          </div>

        </div>

        <hr className="my-8 border-gray-200" />

        <p className="text-center text-xs text-gray-400">
          © 2024 greatstack.dev — All rights reserved
        </p>

      </div>
    </footer>
  );
};

export default Footer;
