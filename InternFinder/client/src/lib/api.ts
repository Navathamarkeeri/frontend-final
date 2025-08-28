import type { Internship, Resume, InternshipFilters, ResumeFormData } from '@/types';
import { mockInternships, mockResumes, mockSavedInternships } from './mockData';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const internshipAPI = {
  search: async (filters: InternshipFilters & { limit?: number; offset?: number }) => {
    await delay(500); // Simulate network delay
    
    let filteredInternships = [...mockInternships];
    
    // Apply filters
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filteredInternships = filteredInternships.filter(
        internship => 
          internship.title.toLowerCase().includes(searchLower) ||
          internship.company.toLowerCase().includes(searchLower) ||
          internship.description.toLowerCase().includes(searchLower)
      );
    }
    
    if (filters.location) {
      filteredInternships = filteredInternships.filter(
        internship => internship.location.toLowerCase().includes(filters.location!.toLowerCase())
      );
    }
    
    if (filters.workType && filters.workType.length > 0) {
      filteredInternships = filteredInternships.filter(
        internship => filters.workType!.includes(internship.workType)
      );
    }
    
    if (filters.minStipend) {
      filteredInternships = filteredInternships.filter(
        internship => internship.stipend >= filters.minStipend!
      );
    }
    
    if (filters.maxStipend) {
      filteredInternships = filteredInternships.filter(
        internship => internship.stipend <= filters.maxStipend!
      );
    }
    
    // Apply sorting
    if (filters.sortBy === 'date') {
      filteredInternships.sort((a, b) => b.postedDate.getTime() - a.postedDate.getTime());
    } else if (filters.sortBy === 'stipend') {
      filteredInternships.sort((a, b) => b.stipend - a.stipend);
    }
    
    // Apply pagination
    const limit = filters.limit || 10;
    const offset = filters.offset || 0;
    const paginatedInternships = filteredInternships.slice(offset, offset + limit);
    
    return {
      internships: paginatedInternships,
      total: filteredInternships.length
    };
  },
  
  getById: async (id: string) => {
    await delay(300);
    const internship = mockInternships.find(i => i.id === id);
    if (!internship) throw new Error('Internship not found');
    return internship;
  },
};

export const resumeAPI = {
  getAll: async (userId: string) => {
    await delay(400);
    return mockResumes.filter(resume => resume.userId === userId);
  },
  
  getById: async (id: string) => {
    await delay(300);
    const resume = mockResumes.find(r => r.id === id);
    if (!resume) throw new Error('Resume not found');
    return resume;
  },
  
  create: async (data: ResumeFormData & { userId: string }) => {
    await delay(600);
    const newResume: Resume = {
      id: Date.now().toString(),
      userId: data.userId,
      title: data.title,
      content: JSON.stringify(data),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    mockResumes.push(newResume);
    return newResume;
  },
  
  update: async (id: string, data: Partial<ResumeFormData>) => {
    await delay(500);
    const resumeIndex = mockResumes.findIndex(r => r.id === id);
    if (resumeIndex === -1) throw new Error('Resume not found');
    
    mockResumes[resumeIndex] = {
      ...mockResumes[resumeIndex],
      content: JSON.stringify(data),
      updatedAt: new Date(),
    };
    return mockResumes[resumeIndex];
  },
  
  delete: async (id: string) => {
    await delay(400);
    const resumeIndex = mockResumes.findIndex(r => r.id === id);
    if (resumeIndex === -1) throw new Error('Resume not found');
    
    mockResumes.splice(resumeIndex, 1);
    return { success: true };
  },
};

export const savedInternshipsAPI = {
  getAll: async (userId: string) => {
    await delay(300);
    return mockSavedInternships.filter(saved => saved.userId === userId);
  },
  
  save: async (userId: string, internshipId: string) => {
    await delay(400);
    const newSaved = {
      id: Date.now().toString(),
      userId,
      internshipId,
      savedAt: new Date(),
    };
    mockSavedInternships.push(newSaved);
    return newSaved;
  },
  
  remove: async (userId: string, internshipId: string) => {
    await delay(400);
    const savedIndex = mockSavedInternships.findIndex(
      saved => saved.userId === userId && saved.internshipId === internshipId
    );
    if (savedIndex === -1) throw new Error('Saved internship not found');
    
    mockSavedInternships.splice(savedIndex, 1);
    return { success: true };
  },
};
