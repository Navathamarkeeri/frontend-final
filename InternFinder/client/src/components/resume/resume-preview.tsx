import type { ResumeFormData } from '@/types';

interface ResumePreviewProps {
  data: ResumeFormData;
  className?: string;
}

export default function ResumePreview({ data, className }: ResumePreviewProps) {
  const formatSkills = (skillsString: string) => {
    return skillsString.split(',').map(skill => skill.trim()).filter(Boolean);
  };

  return (
    <div className={`bg-white ${className}`} data-testid="resume-preview">
      <div className="p-8" style={{ minHeight: '297mm', fontSize: '14px', lineHeight: '1.4' }}>
        {/* Header */}
        <div className="border-b border-gray-300 pb-4 mb-6">
          <h1 className="text-2xl font-bold text-gray-900" data-testid="preview-full-name">
            {data.personalInfo.fullName || 'Full Name'}
          </h1>
          <div className="text-gray-600 mt-2 space-y-1">
            <div data-testid="preview-email">{data.personalInfo.email || 'email@example.com'}</div>
            <div data-testid="preview-phone">{data.personalInfo.phone || 'Phone number'}</div>
            <div data-testid="preview-location">{data.personalInfo.location || 'Location'}</div>
            {data.personalInfo.linkedin && (
              <div data-testid="preview-linkedin">{data.personalInfo.linkedin}</div>
            )}
          </div>
        </div>

        {/* Professional Summary */}
        {data.personalInfo.summary && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Professional Summary</h2>
            <p className="text-gray-700" data-testid="preview-summary">
              {data.personalInfo.summary}
            </p>
          </div>
        )}

        {/* Education */}
        {data.education.length > 0 && data.education[0].institution && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Education</h2>
            <div className="space-y-3">
              {data.education.map((edu, index) => (
                edu.institution && (
                  <div key={edu.id} data-testid={`preview-education-${index}`}>
                    <div className="font-medium">
                      {edu.degree} {edu.field && `in ${edu.field}`}
                    </div>
                    <div className="text-gray-600">{edu.institution}{edu.year && `, ${edu.year}`}</div>
                    {edu.grade && <div className="text-gray-600">GPA: {edu.grade}</div>}
                  </div>
                )
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {data.skills && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Skills</h2>
            <p className="text-gray-700" data-testid="preview-skills">
              {formatSkills(data.skills).join(', ')}
            </p>
          </div>
        )}

        {/* Projects */}
        {data.projects.length > 0 && data.projects[0].name && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Projects</h2>
            <div className="space-y-4">
              {data.projects.map((project, index) => (
                project.name && (
                  <div key={project.id} data-testid={`preview-project-${index}`}>
                    <div className="font-medium">{project.name}</div>
                    {project.technologies && (
                      <div className="text-gray-600 text-sm">{project.technologies}</div>
                    )}
                    {project.description && (
                      <div className="text-gray-700 text-sm">{project.description}</div>
                    )}
                    {project.url && (
                      <div className="text-blue-600 text-sm underline">{project.url}</div>
                    )}
                  </div>
                )
              ))}
            </div>
          </div>
        )}

        {/* Experience */}
        {data.experience.length > 0 && data.experience[0].title && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Experience</h2>
            <div className="space-y-4">
              {data.experience.map((exp, index) => (
                exp.title && (
                  <div key={exp.id} data-testid={`preview-experience-${index}`}>
                    <div className="font-medium">{exp.title}</div>
                    <div className="text-gray-600">
                      {exp.company} • {exp.startDate} - {exp.endDate}
                    </div>
                    {exp.description && (
                      <div className="text-gray-700 text-sm mt-1">{exp.description}</div>
                    )}
                  </div>
                )
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
