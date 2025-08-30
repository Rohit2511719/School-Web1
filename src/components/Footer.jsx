import React from "react";
import { FaTwitter, FaFacebook, FaLinkedin, FaInstagram, FaGithub, FaYoutube } from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black text-gray-300">
      <div className="w-full px-6 py-12">

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          
          {/* Col 1: Logo + Social */}
          <div className="col-span-2 sm:col-span-1 flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-white">masai.</h2>
            <p className="text-sm">Follow us</p>
            
            {/* MODIFIED: Changed from grid to flex for better wrapping */}
            <div className="flex flex-wrap gap-4">
              <a href="#"><FaTwitter className="text-lg hover:text-white" /></a>
              <a href="#"><FaFacebook className="text-lg hover:text-white" /></a>
              <a href="#"><FaLinkedin className="text-lg hover:text-white" /></a>
              <a href="#"><FaInstagram className="text-lg hover:text-white" /></a>
              <a href="#"><FaGithub className="text-lg hover:text-white" /></a>
              <a href="#"><FaYoutube className="text-lg hover:text-white" /></a>
            </div>
          </div>

          {/* Col 2: Institute Partners */}
          <div>
            <h3 className="font-semibold text-white mb-4">Institute Partners</h3>
            <ul className="space-y-2 text-sm">
              <li>Daksh Gurukul, IIT Guwahati</li>
              <li>CCE, IIT Mandi</li>
              <li>IIM Mumbai</li>
              <li>Vishlesan I-Hub, IIT Patna</li>
              <li>IIM Sirmaur</li>
              <li>TiHAN – IIT Hyderabad</li>
              <li>BITSOM</li>
              <li>IIM Trichy</li>
              <li>SP Jain School of Global Management</li>
            </ul>
          </div>

          {/* Col 3: Masai */}
          <div>
            <h3 className="font-semibold text-white mb-4">Masai</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Our Team</a></li>
              <li><a href="#" className="hover:text-white">Our Investors</a></li>
              <li><a href="#" className="hover:text-white">Newsroom</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
              <li><a href="#" className="hover:text-white">FAQ</a></li>
            </ul>
          </div>

          {/* Col 4: Community */}
          <div>
            <h3 className="font-semibold text-white mb-4">Community</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Success Stories</a></li>
              <li><a href="#" className="hover:text-white">Hire From Us</a></li>
              <li><a href="#" className="hover:text-white">Talent Circle</a></li>
              <li><a href="#" className="hover:text-white">Industry Mentors</a></li>
              <li><a href="#" className="hover:text-white">Become Coach</a></li>
            </ul>
          </div>

          {/* Col 5: Resources */}
          <div>
            <h3 className="font-semibold text-white mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Masai Blog</a></li>
              <li><a href="#" className="hover:text-white">MisogiAI</a></li>
              <li><a href="#" className="hover:text-white">Placed</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Col 6: CTA */}
          <div className="col-span-2 sm:col-span-1 flex flex-col justify-start">
            <h3 className="font-semibold text-white mb-4">
              Connect with a growing community of learners
            </h3>
            <button
              className="inline-block bg-red-600 hover:bg-red-700 text-white font-sm px-5 py-3 rounded-full text-center w-full sm:w-auto cursor-pointer"
            >
              Join our Telegram →
            </button>
          </div>
        </div>
      </div>

      {/* Bottom  */}
      <div className="border-t border-gray-800 ">
        <div className="max-w-7xl mx-auto px-6 py-4 text-sm text-gray-400">
          <div className="flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-4 sm:gap-0">
            <p>© {year} by Masai School | A Nolan Edutech Pvt Ltd Venture</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;