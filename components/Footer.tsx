import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full max-w-2xl mx-auto text-center py-4 mt-4">
      <div className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-800 dark:text-yellow-300 px-4 py-3 rounded-lg text-xs" role="alert">
        <p className="font-bold mb-1">Disclaimer</p>
        <p>
          This AI assessment is for informational purposes only and is not a substitute for professional medical advice. Always consult a qualified health provider for any medical concerns.
        </p>
      </div>
       <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">
        Powered by Google Gemini
      </p>
    </footer>
  );
};

export default Footer;