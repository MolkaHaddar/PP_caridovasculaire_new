import React from 'react';
import { FormData, CholesterolLevel, GlucoseLevel } from '../types';
import { SpinnerIcon } from './icons/SpinnerIcon';

interface PredictionFormProps {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
}

const inputBaseClasses = "w-full px-4 py-2.5 mt-1 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700/50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200";
const labelBaseClasses = "block text-sm font-medium text-slate-700 dark:text-slate-300";

const optionsBaseClasses = "flex-1 text-center py-2.5 px-2 rounded-md cursor-pointer transition-all duration-200 text-sm font-semibold";
const optionsActiveClasses = "bg-blue-600 text-white shadow";
const optionsInactiveClasses = "bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600";

const CustomRadioGroup = <T extends string>({ label, name, value, options, onChange }: {
    label: string;
    name: keyof FormData;
    value: T;
    options: { value: T; label: string }[];
    onChange: (name: keyof FormData, value: T) => void;
}) => (
    <div className="sm:col-span-2">
        <label className={labelBaseClasses}>{label}</label>
        <div className="flex items-center gap-2 mt-1 bg-slate-100 dark:bg-slate-900/50 p-1 rounded-lg">
            {options.map(opt => (
                <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChange(name, opt.value)}
                    className={`${optionsBaseClasses} ${value === opt.value ? optionsActiveClasses : optionsInactiveClasses}`}
                >
                    {opt.label}
                </button>
            ))}
        </div>
    </div>
);

const PredictionForm: React.FC<PredictionFormProps> = ({ formData, setFormData, handleSubmit, isLoading }) => {

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
        const { checked } = e.target;
        setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
        setFormData(prev => ({ ...prev, [name]: parseFloat(value) }));
    }
  };

  const handleOptionChange = (name: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const cholesterolOptions: { value: CholesterolLevel; label: string }[] = [
    { value: 'normal', label: 'Normal' },
    { value: 'above_normal', label: 'Above Normal' },
    { value: 'well_above_normal', label: 'Well Above' },
  ];

  const glucoseOptions: { value: GlucoseLevel; label: string }[] = [
    { value: 'normal', label: 'Normal' },
    { value: 'above_normal', label: 'Above Normal' },
    { value: 'well_above_normal', label: 'Well Above' },
  ];
  
  const genderOptions = [
      { value: 'male', label: 'Male' },
      { value: 'female', label: 'Female' },
  ];

  const lifestyleOptions: { name: 'smoker' | 'alcoholic' | 'active'; label: string }[] = [
      { name: 'smoker', label: 'Smoker' },
      { name: 'alcoholic', label: 'Alcoholic' },
      { name: 'active', label: 'Physically Active' },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
        {/* Age */}
        <div>
          <label htmlFor="age" className={labelBaseClasses}>Age</label>
          <input type="number" id="age" name="age" value={formData.age} onChange={handleChange} className={inputBaseClasses} min="1" required />
        </div>
        
        {/* Height */}
        <div>
          <label htmlFor="height" className={labelBaseClasses}>Height (cm)</label>
          <input type="number" id="height" name="height" value={formData.height} onChange={handleChange} className={inputBaseClasses} min="1" required />
        </div>

        {/* Weight */}
        <div>
          <label htmlFor="weight" className={labelBaseClasses}>Weight (kg)</label>
          <input type="number" id="weight" name="weight" value={formData.weight} onChange={handleChange} className={inputBaseClasses} min="1" required />
        </div>
        
        {/* Systolic BP */}
        <div>
          <label htmlFor="systolic_bp" className={labelBaseClasses}>Systolic BP</label>
          <input type="number" id="systolic_bp" name="systolic_bp" value={formData.systolic_bp} onChange={handleChange} className={inputBaseClasses} min="1" required />
        </div>

        {/* Diastolic BP */}
        <div>
          <label htmlFor="diastolic_bp" className={labelBaseClasses}>Diastolic BP</label>
          <input type="number" id="diastolic_bp" name="diastolic_bp" value={formData.diastolic_bp} onChange={handleChange} className={inputBaseClasses} min="1" required />
        </div>

        <div className="sm:col-span-2 space-y-4 mt-2">
            <CustomRadioGroup label="Gender" name="gender" value={formData.gender} options={genderOptions} onChange={handleOptionChange} />
            <CustomRadioGroup label="Cholesterol Level" name="cholesterol" value={formData.cholesterol} options={cholesterolOptions} onChange={handleOptionChange} />
            <CustomRadioGroup label="Glucose Level" name="glucose" value={formData.glucose} options={glucoseOptions} onChange={handleOptionChange} />
        </div>
      </div>
      
      <div>
        <label className={labelBaseClasses}>Lifestyle Factors</label>
        <div className="grid grid-cols-3 gap-2 mt-1 bg-slate-100 dark:bg-slate-900/50 p-1 rounded-lg">
            {lifestyleOptions.map((item) => (
                <button
                    key={item.name}
                    type="button"
                    onClick={() => handleOptionChange(item.name, !formData[item.name])}
                    className={`${optionsBaseClasses} ${formData[item.name] ? optionsActiveClasses : optionsInactiveClasses}`}
                >
                    {item.label}
                </button>
            ))}
        </div>
      </div>

      <button type="submit" disabled={isLoading} className="w-full flex justify-center items-center gap-2 bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-800 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105">
        {isLoading ? (
          <>
            <SpinnerIcon className="w-5 h-5 animate-spin"/>
            <span>Analyzing...</span>
          </>
        ) : (
          'Analyze My Risk'
        )}
      </button>
    </form>
  );
};

export default PredictionForm;