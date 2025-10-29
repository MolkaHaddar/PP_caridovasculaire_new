
export type CholesterolLevel = 'normal' | 'above_normal' | 'well_above_normal';
export type GlucoseLevel = 'normal' | 'above_normal' | 'well_above_normal';

export interface FormData {
  age: number;
  gender: 'male' | 'female';
  height: number; // in cm
  weight: number; // in kg
  systolic_bp: number;
  diastolic_bp: number;
  cholesterol: CholesterolLevel;
  glucose: GlucoseLevel;
  smoker: boolean;
  alcoholic: boolean;
  active: boolean;
}

export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Very High';

export interface PredictionResult {
  riskLevel: RiskLevel;
  riskScore: number;
  summary: string;
  recommendations: string[];
}
