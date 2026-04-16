import React from "react";

import fbImg from "../../../assets/images/facebook.png";
import instagramImg from "../../../assets/images/instagram.png";
import xImg from "../../../assets/images/twitter.png";

const Footer = () => {
  return (
    <footer className="bg-[#244D3F] border-t border-red-900/50 pt-16 pb-10">
        <div className="flex flex-col justify-center text-center  items-center w-[80%] mx-auto px-6 space-y-5">

          {/* Logo & Description */}
            <div className="">
              <div className="flex items-center justify-center gap-3 mb-6">
                <h2 className="text-5xl font-bold tracking-tighter text-white">
                  KeenKeeper
                </h2>
              </div>

              <p className="text-zinc-400 text-lg">
                Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
              </p>

            </div>

            <div className="">
                <h3 className="text-white font-semibold mb-6 text-lg">Social Links</h3>
                <ul className="flex space-x-4 text-zinc-400">
                  <li>
                    <a href="#" className="hover:text-white transition">
                      <img src={instagramImg} />
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition">
                      <img src={fbImg} />
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-white transition">
                      <img src={xImg} />
                    </a>
                  </li>
                </ul>
            </div>

      </div>
      
      {/* Bottom Bar */}
      <div className="mt-16 w-[80%] mx-auto pt-8 border-t border-zinc-600 flex flex-col text-gray-400 md:flex-row items-center justify-between gap-4 text-sm">
        <div>© {new Date().getFullYear()} DigiTools. All rights reserved.</div>

        <div className="flex gap-6">
          <a href="#" className="hover:text-red-400 transition">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-red-400 transition">
            Terms of Service
          </a>
          <a href="#" className="hover:text-red-400 transition">
            Cookies
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;