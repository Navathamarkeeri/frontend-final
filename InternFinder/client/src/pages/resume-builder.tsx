import { useState, useEffect } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Eye, Save, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import ResumeForm from '@/components/resume/resume-form';
import ResumePreview from '@/components/resume/resume-preview';
import { resumeAPI } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import type { ResumeFormData } from '@/types';

export default function ResumeBuilder() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [resumeData, setResumeData] = useState<ResumeFormData>({
    title: '',
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      summary: '',
    },
    education: [{
      id: Date.now().toString(),
      institution: '',
      degree: '',
      field: '',
      year: '',
      grade: '',
    }],
    experience: [],
    projects: [{
      id: (Date.now() + 1).toString(),
      name: '',
      technologies: '',
      description: '',
      url: '',
    }],
    skills: '',
  });

  // Mock user ID - in real app this would come from auth context
  const userId = "mock-user-id";

  const createResumeMutation = useMutation({
    mutationFn: (data: ResumeFormData) => resumeAPI.create({ ...data, userId }),
    onSuccess: () => {
      toast({
        title: "Resume Created",
        description: "Your resume has been created successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/resumes'] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create resume. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleFormChange = (data: ResumeFormData) => {
    setResumeData(data);
  };

  const handleSave = async (data: ResumeFormData) => {
    try {
      await createResumeMutation.mutateAsync(data);
    } catch (error) {
      // Error handled in mutation
    }
  };

  const handleDownload = (data: ResumeFormData) => {
    // In a real app, this would generate and download a PDF
    // For now, we'll show a success message
    toast({
      title: "Download Started",
      description: "Your resume PDF is being generated...",
    });
    
    // Create a simple text version for download
    const resumeText = `
${data.personalInfo.fullName}
${data.personalInfo.email} | ${data.personalInfo.phone}
${data.personalInfo.location}
${data.personalInfo.linkedin}

PROFESSIONAL SUMMARY
${data.personalInfo.summary}

EDUCATION
${data.education.map(edu => `${edu.degree} in ${edu.field} - ${edu.institution} (${edu.year})`).join('\n')}

SKILLS
${data.skills}

PROJECTS
${data.projects.map(project => `${project.name} - ${project.technologies}\n${project.description}`).join('\n\n')}

EXPERIENCE
${data.experience.map(exp => `${exp.title} at ${exp.company} (${exp.startDate} - ${exp.endDate})\n${exp.description}`).join('\n\n')}
    `.trim();

    // Create blob and download
    const blob = new Blob([resumeText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${data.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Resume Builder</h1>
        <p className="mt-2 text-gray-600">Create a professional resume in minutes</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form Section */}
        <div className="space-y-6">
          <ResumeForm
            initialData={resumeData}
            onSubmit={handleDownload}
            onSave={handleSave}
            isLoading={createResumeMutation.isPending}
          />
        </div>

        {/* Preview Section */}
        <div className="lg:sticky lg:top-8">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Resume Preview</CardTitle>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="sm"
                      data-testid="button-full-preview"
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      Full Preview
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
                    <DialogHeader>
                      <DialogTitle>Resume Preview</DialogTitle>
                    </DialogHeader>
                    <ResumePreview data={resumeData} />
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="border border-gray-300 rounded-lg overflow-hidden">
                <div 
                  className="transform scale-75 origin-top-left"
                  style={{ width: '133.33%', height: 'auto' }}
                >
                  <ResumePreview 
                    data={resumeData} 
                    className="w-full"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
