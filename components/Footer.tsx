
import React from 'react';
import TwitterIcon from './icons/TwitterIcon';
import LinkedInIcon from './icons/LinkedInIcon';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 mt-12 border-t border-gray-700">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between">
        <p className="text-sm text-gray-400 mb-4 sm:mb-0">
          &copy; {new Date().getFullYear()} PixelPerfect Inc. All rights reserved.
        </p>
        <div className="flex space-x-6">
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
            <span className="sr-only">Twitter</span>
            <TwitterIcon />
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
            <span className="sr-only">LinkedIn</span>
            <LinkedInIcon />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
