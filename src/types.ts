export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  qualification: string;
  experience: string;
  rating: number;
  reviewCount: number;
  fee: number;
  image: string;
  availableDays: string[];
  slots: string[];
  about: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  patientPhone: string;
  patientEmail?: string;
  patientAge: number;
  gender: 'Male' | 'Female' | 'Other';
  doctorId: string;
  doctorName: string;
  specialty: string;
  date: string;
  timeSlot: string;
  type: 'In-Clinic' | 'Video Teleconsult';
  symptoms: string;
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';
  createdAt: string;
  bookingCode: string;
}

export interface LabPackage {
  id: string;
  title: string;
  category: string;
  testCount: number;
  tests: string[];
  originalPrice: number;
  discountedPrice: number;
  turnaroundTime: string;
  fastingRequired: boolean;
  popular?: boolean;
}

export interface PharmacyItem {
  id: string;
  name: string;
  category: string;
  dosage: string;
  packSize: string;
  price: number;
  requiresPrescription: boolean;
  inStock: boolean;
  description: string;
  activeIngredients?: string;
  manufacturer?: string;
  usageInstructions?: string;
  precautions?: string;
  genericName?: string;
  genericSavingsPercent?: number;
}

export interface PatientRecord {
  id: string;
  patientName: string;
  recordType: 'Lab Report' | 'Prescription' | 'Vaccination Record';
  date: string;
  doctorName: string;
  summary: string;
  downloadUrl?: string;
  metrics?: { label: string; value: string; status: 'Normal' | 'Attention' | 'Critical' }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  urgency?: 'Green' | 'Amber' | 'Red';
  recommendedSpecialty?: string;
}
