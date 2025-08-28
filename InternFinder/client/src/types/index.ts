// Core types for the application
export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

export interface Internship {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: string[];
  stipend: number;
  duration: string;
  workType: string;
  companyType: string;
  applicationDeadline: Date;
  postedDate: Date;
  isActive: boolean;
}

export interface Resume {
  id: string;
  userId: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SavedInternship {
  id: string;
  userId: string;
  internshipId: string;
  savedAt: Date;
}

export interface InternshipFilters {
  search?: string;
  location?: string;
  role?: string;
  duration?: string;
  minStipend?: number;
  maxStipend?: number;
  workType?: string[];
  companyType?: string[];
  sortBy?: string;
}

export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  summary: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  year: string;
  grade: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  technologies: string;
  description: string;
  url: string;
}

export interface ResumeFormData {
  title: string;
  personalInfo: PersonalInfo;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: string;
}
