import React from 'react';
import { PredictionResult, RiskLevel } from '../types';

interface ResultDisplayProps {
  result: PredictionResult;
  onReset: () => void;
}

const getRiskColorClasses = (riskLevel: RiskLevel): { text: string; bg: string; border: string; } => {
  switch (riskLevel) {
    case 'Low':
      return { text: 'text-green-500', bg: 'bg-green-500/10', border: 'border-green-500' };
    case 'Medium':
      return { text: 'text-yellow-500', bg: 'bg-yellow-500/10', border: 'border-yellow-500' };
    case 'High':
      return { text: 'text-orange-500', bg: 'bg-orange-500/10', border: 'border-orange-500' };
    case 'Very High':
      return { text: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500' };
    default:
      return { text: 'text-slate-500', bg: 'bg-slate-500/10', border: 'border-slate-500' };
  }
};

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, onReset }) => {
  const colorClasses = getRiskColorClasses(result.riskLevel);
  const riskScorePercentage = Math.round(result.riskScore);

  return (
    <div className="w-full text-center animate-fade-in">
      <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">Your AI Health Assessment</h3>
      
      <div className={`inline-block px-4 py-1.5 rounded-full text-lg font-bold mb-4 ${colorClasses.bg} ${colorClasses.text}`}>
        Risk Level: {result.riskLevel}
      </div>

      <div className="relative w-40 h-40 mx-auto mb-4">
        <svg className="w-full h-full" viewBox="0 0 36 36">
          <path
            className="text-slate-200 dark:text-slate-700"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            className={colorClasses.text}
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray={`${riskScorePercentage}, 100`}
            strokeLinecap="round"
            transform="rotate(-90 18 18)"
            style={{transition: 'stroke-dasharray 1s ease-out'}}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-3xl font-bold ${colorClasses.text}`}>{riskScorePercentage}</span>
            <span className="text-sm text-slate-500 dark:text-slate-400">Risk Score</span>
        </div>
      </div>
      
      <div className="text-left space-y-4">
        <div>
            <h4 className="font-semibold text-lg mb-1">Summary</h4>
            <p className="text-slate-600 dark:text-slate-400 text-sm">{result.summary}</p>
        </div>
        <div>
            <h4 className="font-semibold text-lg mb-2">Recommendations</h4>
            <ul className="space-y-2">
                {result.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start">
                        <svg className={`flex-shrink-0 w-5 h-5 mt-0.5 mr-2 ${colorClasses.text}`} fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
                        </svg>
                        <span className="text-slate-600 dark:text-slate-400 text-sm">{rec}</span>
                    </li>
                ))}
            </ul>
        </div>
      </div>
      
      <button 
        onClick={onReset}
        className="mt-8 w-full bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold py-2.5 px-6 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
      >
        Analyze Again
      </button>
    </div>
  );
};

export default ResultDisplay;