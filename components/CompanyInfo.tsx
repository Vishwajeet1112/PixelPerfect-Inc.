import React from 'react';
import TwitterIcon from './icons/TwitterIcon';
import LinkedInIcon from './icons/LinkedInIcon';

const CompanyInfo: React.FC = () => {
  return (
    <div className="lg:sticky lg:top-24">
      <div className="bg-gray-800 rounded-lg shadow-lg p-6">
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0">
             <img className="h-16 w-16 rounded-full border-2 border-teal-400" src="https://picsum.photos/200" alt="Company Logo" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">PixelPerfect Inc.</h3>
            <p className="text-sm text-gray-400">Digital Experience Agency</p>
            <a href="#" className="text-sm text-teal-400 hover:text-teal-300">View company profile &rarr;</a>
          </div>
        </div>
        
        <div className="mt-6 space-y-4 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Employment Type</span>
            <span className="font-semibold text-white">Full-time</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Experience Level</span>
            <span className="font-semibold text-white">Mid-Senior</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Salary Range</span>
            <span className="font-semibold text-white">Competitive</span>
          </div>
        </div>

        <div className="mt-6">
          <button className="w-full bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:-translate-y-1">
            Apply Now
          </button>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <button className="w-full bg-gray-700 hover:bg-gray-600 text-gray-200 font-bold py-2 px-4 rounded-lg flex items-center justify-center transition duration-300">
              <TwitterIcon />
              <span className="ml-2 text-sm">Twitter</span>
            </button>
            <button className="w-full bg-gray-700 hover:bg-gray-600 text-gray-200 font-bold py-2 px-4 rounded-lg flex items-center justify-center transition duration-300">
              <LinkedInIcon />
              <span className="ml-2 text-sm">LinkedIn</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyInfo;
