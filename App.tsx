import React, { useState, useCallback } from 'react';
import { FormData, PredictionResult } from './types';
import Header from './components/Header';
import PredictionForm from './components/PredictionForm';
import ResultDisplay from './components/ResultDisplay';
import Footer from './components/Footer';
import Welcome from './components/Welcome';
import { getPrediction } from './services/geminiService';
import { SpinnerIcon } from './components/icons/SpinnerIcon';

const App: React.FC = () => {
  const [appState, setAppState] = useState<'welcome' | 'main'>('welcome');

  const [formData, setFormData] = useState<FormData>({
    age: 50,
    gender: 'male',
    height: 175,
    weight: 80,
    systolic_bp: 120,
    diastolic_bp: 80,
    cholesterol: 'normal',
    glucose: 'normal',
    smoker: false,
    alcoholic: false,
    active: true,
  });

  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    setPrediction(null);

    try {
      const result = await getPrediction(formData);
      setPrediction(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [formData]);

  const handleReset = () => {
    setPrediction(null);
    setError(null);
    setIsLoading(false);
  }
  
  if (appState === 'welcome') {
    return <Welcome onStart={() => setAppState('main')} />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-start text-slate-800 dark:text-slate-200 p-4 font-sans">
      <Header />
      
      <main className="w-full max-w-2xl mx-auto flex-grow mt-4">
        <div className="bg-white dark:bg-slate-800/50 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-2xl shadow-slate-500/10 dark:shadow-black/20 ring-1 ring-slate-200 dark:ring-slate-700">
           {isLoading ? (
              <div className="text-center min-h-[400px] flex flex-col justify-center items-center">
                <SpinnerIcon className="w-12 h-12 text-blue-600 animate-spin mx-auto" />
                <p className="mt-4 text-lg">Analyzing your health data...</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Our AI is processing your information. Please wait a moment.</p>
              </div>
            ) : error ? (
              <div className="text-center min-h-[400px] flex flex-col justify-center items-center">
                <div className="text-red-500">
                  <h3 className="text-xl font-semibold mb-2">An Error Occurred</h3>
                  <p>{error}</p>
                   <button 
                    onClick={handleReset} 
                    className="mt-6 bg-red-500 text-white font-semibold py-2 px-6 rounded-lg hover:bg-red-600 transition-colors">
                    Try Again
                  </button>
                </div>
              </div>
            ) : prediction ? (
              <ResultDisplay result={prediction} onReset={handleReset} />
            ) : (
              <div>
                <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white text-center">Enter Your Health Metrics</h2>
                <PredictionForm 
                  formData={formData} 
                  setFormData={setFormData}
                  handleSubmit={handleSubmit}
                  isLoading={isLoading}
                />
              </div>
            )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;