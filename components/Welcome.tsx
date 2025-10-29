import React from 'react';
import { HeartIcon } from './icons/HeartIcon';

interface WelcomeProps {
  onStart: () => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-4 animate-fade-in">
      <div className="max-w-2xl">
        <div className="relative inline-block mb-8">
            <HeartIcon className="w-24 h-24 text-red-500 animate-pulse" />
            <div className="absolute top-0 left-0 w-full h-full bg-red-400 rounded-full blur-2xl opacity-30 -z-10"></div>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight animate-slide-up [animation-delay:0.2s]">
          Cardiovascular AI <br /> Risk Analyzer
        </h1>
        <p className="mt-6 text-lg max-w-xl mx-auto text-slate-600 dark:text-slate-400 animate-slide-up [animation-delay:0.4s]">
          Leverage the power of AI to gain insights into your cardiovascular health. Answer a few questions to receive a personalized risk assessment and actionable recommendations.
        </p>
        <div className="mt-10 animate-slide-up [animation-delay:0.6s]">
          <button 
            onClick={onStart} 
            className="bg-blue-600 text-white font-bold text-lg py-4 px-8 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/50 dark:focus:ring-offset-slate-800 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/20"
          >
            Get Started
          </button>
        </div>
      </div>
      <div className="absolute bottom-6 text-center text-xs text-slate-500 dark:text-slate-400">
        <p className="font-bold">Disclaimer</p>
        <p>This tool is for informational purposes only and is not a substitute for professional medical advice.</p>
      </div>
    </div>
  );
};

export default Welcome;