
import React from 'react';
import LocationIcon from './icons/LocationIcon';

const JobDetails: React.FC = () => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6 border-b border-gray-700">
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">UI/UX Designer</h2>
          <div className="mt-2 flex items-center text-sm text-gray-400">
            <LocationIcon />
            <span className="ml-2">Dubai</span>
            <span className="mx-2 text-gray-600">|</span>
            <span>Full-time</span>
          </div>
        </div>
        <div className="mt-4 sm:mt-0">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-teal-500/10 text-teal-400">
            Design Department
          </span>
        </div>
      </div>

      <div className="mt-8 space-y-8 text-gray-300">
        <div>
          <h3 className="text-xl font-bold text-white mb-3">Job Description</h3>
          <p>We are looking for a talented and creative UI/UX Designer to join our design team in Dubai. The ideal candidate will be passionate about crafting engaging user experiences and intuitive interfaces for web and mobile applications. You’ll work closely with product managers, developers, and other stakeholders to transform ideas into seamless digital experiences.</p>
        </div>

        <div>
          <h3 className="text-xl font-bold text-white mb-3">Key Responsibilities</h3>
          <ul className="list-disc list-outside space-y-2 pl-5">
            <li>Design intuitive, user-centered interfaces for web and mobile platforms.</li>
            <li>Conduct user research, competitor analysis, and usability testing.</li>
            <li>Create wireframes, user flows, prototypes, and high-fidelity mockups.</li>
            <li>Collaborate with developers to ensure design consistency during implementation.</li>
            <li>Translate business and user needs into innovative, functional design solutions.</li>
            <li>Maintain and evolve design systems and brand guidelines.</li>
            <li>Stay updated with the latest UI/UX trends, tools, and technologies.</li>
          </ul>
        </div>
        
        <div>
          <h3 className="text-xl font-bold text-white mb-3">Qualifications</h3>
          <ul className="list-disc list-outside space-y-2 pl-5">
            <li>Proven experience as a UI/UX Designer or similar role.</li>
            <li>Strong portfolio of design projects.</li>
            <li>Proficiency in design software (e.g., Figma, Sketch, Adobe XD).</li>
            <li>Excellent visual design skills with sensitivity to user-system interaction.</li>
            <li>Ability to solve problems creatively and effectively.</li>
            <li>Up-to-date with the latest UI trends, techniques, and technologies.</li>
            <li>BSc in Design, Computer Science or relevant field.</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold text-white mb-3">What We Offer</h3>
          <ul className="list-disc list-outside space-y-2 pl-5">
            <li>Competitive salary and benefits package.</li>
            <li>Opportunity to work on exciting and innovative projects.</li>
            <li>A collaborative and creative work environment.</li>
            <li>Professional development and growth opportunities.</li>
            <li>State-of-the-art office and equipment.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
