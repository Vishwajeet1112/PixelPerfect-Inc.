
import React from 'react';
import Header from './components/Header';
import JobDetails from './components/JobDetails';
import CompanyInfo from './components/CompanyInfo';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <JobDetails />
          </div>
          <div className="lg:col-span-4 mt-10 lg:mt-0">
            <CompanyInfo />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
