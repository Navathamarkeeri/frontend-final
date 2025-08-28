import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Bookmark, FileText, Settings, Edit, Trash2, Eye, Download, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { resumeAPI, savedInternshipsAPI } from '@/lib/api';
import { Link } from 'wouter';
import { cn } from '@/lib/utils';

type TabType = 'saved-internships' | 'my-resumes' | 'settings';

export default function Profile() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<TabType>('saved-internships');
  
  // Mock user data - in real app this would come from auth context
  const user = {
    id: "mock-user-id",
    name: "John Doe",
    email: "john@example.com",
    initials: "JD",
    fullName: "John Doe",
    phone: "+91 9876543210",
    location: "Mumbai, India",
    github: "https://github.com/johndoe"
  };

  const { data: savedInternships, isLoading: savedLoading } = useQuery({
    queryKey: ['/api/saved-internships', user.id],
    queryFn: () => savedInternshipsAPI.getAll(user.id),
  });

  const { data: userResumes, isLoading: resumesLoading } = useQuery({
    queryKey: ['/api/resumes', user.id],
    queryFn: () => resumeAPI.getAll(user.id),
  });

  const removeSavedMutation = useMutation({
    mutationFn: (internshipId: string) => savedInternshipsAPI.remove(user.id, internshipId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/saved-internships'] });
      toast({
        title: "Internship Removed",
        description: "The internship has been removed from your saved list.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to remove internship. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteResumeMutation = useMutation({
    mutationFn: (resumeId: string) => resumeAPI.delete(resumeId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/resumes'] });
      toast({
        title: "Resume Deleted",
        description: "The resume has been deleted successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete resume. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleRemoveSaved = async (internshipId: string) => {
    await removeSavedMutation.mutateAsync(internshipId);
  };

  const handleDeleteResume = async (resumeId: string) => {
    await deleteResumeMutation.mutateAsync(resumeId);
  };

  const handleApplyToInternship = (internshipId: string) => {
    toast({
      title: "Application Started",
      description: "Redirecting to application form...",
    });
  };

  const handleViewResume = (resumeId: string) => {
    toast({
      title: "View Resume",
      description: "Opening resume preview...",
    });
  };

  const handleDownloadResume = (resumeId: string) => {
    toast({
      title: "Download Started",
      description: "Your resume is being downloaded...",
    });
  };

  const formatDate = (dateString: string | Date) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = now.getTime() - date.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 14) return '1 week ago';
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    return `${Math.ceil(diffDays / 30)} months ago`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        <p className="mt-2 text-gray-600">Manage your internships and resumes</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Profile Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold" data-testid="user-initials">
                    {user.initials}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900" data-testid="user-name">
                  {user.name}
                </h3>
                <p className="text-gray-600" data-testid="user-email">
                  {user.email}
                </p>
              </div>
              <Separator className="my-6" />
              <div className="space-y-2">
                <Button
                  variant={activeTab === 'saved-internships' ? 'default' : 'ghost'}
                  className={cn(
                    "w-full justify-start",
                    activeTab === 'saved-internships' 
                      ? "bg-blue-100 text-blue-700 hover:bg-blue-200" 
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  )}
                  onClick={() => setActiveTab('saved-internships')}
                  data-testid="tab-saved-internships"
                >
                  <Bookmark className="mr-2 h-4 w-4" />
                  Saved Internships
                </Button>
                <Button
                  variant={activeTab === 'my-resumes' ? 'default' : 'ghost'}
                  className={cn(
                    "w-full justify-start",
                    activeTab === 'my-resumes' 
                      ? "bg-blue-100 text-blue-700 hover:bg-blue-200" 
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  )}
                  onClick={() => setActiveTab('my-resumes')}
                  data-testid="tab-my-resumes"
                >
                  <FileText className="mr-2 h-4 w-4" />
                  My Resumes
                </Button>
                <Button
                  variant={activeTab === 'settings' ? 'default' : 'ghost'}
                  className={cn(
                    "w-full justify-start",
                    activeTab === 'settings' 
                      ? "bg-blue-100 text-blue-700 hover:bg-blue-200" 
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  )}
                  onClick={() => setActiveTab('settings')}
                  data-testid="tab-settings"
                >
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Saved Internships Tab */}
          {activeTab === 'saved-internships' && (
            <Card>
              <CardHeader>
                <CardTitle>Saved Internships</CardTitle>
              </CardHeader>
              <CardContent>
                {savedLoading ? (
                  <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="border border-gray-200 rounded-lg p-4 animate-pulse">
                        <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-full"></div>
                      </div>
                    ))}
                  </div>
                ) : !savedInternships?.length ? (
                  <div className="text-center py-8" data-testid="no-saved-internships">
                    <Bookmark className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <p className="text-gray-500 text-lg">No saved internships yet</p>
                    <p className="text-gray-400 mt-2">
                      <Link href="/internships">
                        <a className="text-blue-600 hover:text-blue-700">Browse internships</a>
                      </Link> to start saving your favorites
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {savedInternships.map((saved: any) => (
                      <div 
                        key={saved.id} 
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow"
                        data-testid={`saved-internship-${saved.internship.id}`}
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">
                              {saved.internship.title}
                            </h3>
                            <p className="text-blue-600 font-medium mb-2">
                              {saved.internship.company}
                            </p>
                            <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                              <span>{saved.internship.location}</span>
                              <span>₹{saved.internship.stipend?.toLocaleString()}/month</span>
                              <span>{saved.internship.duration}</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {saved.internship.skills?.map((skill: string, index: number) => (
                                <Badge key={index} variant="secondary" className="bg-blue-100 text-blue-800">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="flex space-x-2 ml-4">
                            <Button
                              size="sm"
                              onClick={() => handleApplyToInternship(saved.internship.id)}
                              className="bg-blue-600 hover:bg-blue-700"
                              data-testid={`button-apply-${saved.internship.id}`}
                            >
                              Apply
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleRemoveSaved(saved.internship.id)}
                              className="text-red-600 hover:text-red-700"
                              disabled={removeSavedMutation.isPending}
                              data-testid={`button-remove-${saved.internship.id}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* My Resumes Tab */}
          {activeTab === 'my-resumes' && (
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>My Resumes</CardTitle>
                  <Link href="/resume-builder">
                    <Button className="bg-blue-600 hover:bg-blue-700" data-testid="button-create-new-resume">
                      <Plus className="mr-2 h-4 w-4" />
                      Create New
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                {resumesLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="border border-gray-200 rounded-lg p-4 animate-pulse">
                        <div className="h-20 bg-gray-200 rounded mb-3"></div>
                        <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    ))}
                  </div>
                ) : !userResumes?.length ? (
                  <div className="text-center py-8" data-testid="no-resumes">
                    <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <p className="text-gray-500 text-lg">No resumes created yet</p>
                    <p className="text-gray-400 mt-2">
                      <Link href="/resume-builder">
                        <a className="text-blue-600 hover:text-blue-700">Create your first resume</a>
                      </Link> to get started
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {userResumes.map((resume: any) => (
                      <Card key={resume.id} className="hover:shadow-sm transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="w-16 h-20 bg-gray-100 border rounded flex items-center justify-center">
                              <FileText className="h-8 w-8 text-gray-400" />
                            </div>
                            <div className="flex space-x-1">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleViewResume(resume.id)}
                                data-testid={`button-edit-resume-${resume.id}`}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleDeleteResume(resume.id)}
                                className="text-red-600 hover:text-red-700"
                                disabled={deleteResumeMutation.isPending}
                                data-testid={`button-delete-resume-${resume.id}`}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                          <h3 className="font-semibold text-gray-900 mb-1" data-testid={`resume-title-${resume.id}`}>
                            {resume.title}
                          </h3>
                          <p className="text-sm text-gray-600 mb-3">
                            Last updated {formatDate(resume.updatedAt)}
                          </p>
                          <div className="space-y-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="w-full"
                              onClick={() => handleViewResume(resume.id)}
                              data-testid={`button-view-resume-${resume.id}`}
                            >
                              <Eye className="mr-2 h-4 w-4" />
                              View
                            </Button>
                            <Button
                              size="sm"
                              className="w-full bg-blue-600 hover:bg-blue-700"
                              onClick={() => handleDownloadResume(resume.id)}
                              data-testid={`button-download-resume-${resume.id}`}
                            >
                              <Download className="mr-2 h-4 w-4" />
                              Download
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <Card>
              <CardHeader>
                <CardTitle>Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Profile Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input 
                        id="fullName"
                        defaultValue={user.fullName}
                        data-testid="input-settings-full-name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input 
                        id="email"
                        type="email"
                        defaultValue={user.email}
                        data-testid="input-settings-email"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input 
                        id="phone"
                        defaultValue={user.phone}
                        data-testid="input-settings-phone"
                      />
                    </div>
                    <div>
                      <Label htmlFor="location">Location</Label>
                      <Input 
                        id="location"
                        defaultValue={user.location}
                        data-testid="input-settings-location"
                      />
                    </div>
                    <div>
                      <Label htmlFor="github">GitHub Profile</Label>
                      <Input 
                        id="github"
                        type="url"
                        placeholder="https://github.com/username"
                        defaultValue={user.github}
                        data-testid="input-settings-github"
                      />
                    </div>
                    <div>
                      <Label htmlFor="linkedin">LinkedIn Profile</Label>
                      <Input 
                        id="linkedin"
                        type="url"
                        placeholder="https://linkedin.com/in/username"
                        data-testid="input-settings-linkedin"
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Preferences</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="emailNotifications"
                        defaultChecked={true}
                        data-testid="checkbox-email-notifications"
                      />
                      <Label htmlFor="emailNotifications" className="text-sm">
                        Email notifications for new internships
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="weeklyDigest"
                        data-testid="checkbox-weekly-digest"
                      />
                      <Label htmlFor="weeklyDigest" className="text-sm">
                        Weekly digest of internship recommendations
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="applicationReminders"
                        defaultChecked={true}
                        data-testid="checkbox-application-reminders"
                      />
                      <Label htmlFor="applicationReminders" className="text-sm">
                        Reminders for application deadlines
                      </Label>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Change Password</h3>
                  <div className="space-y-4 max-w-md">
                    <div>
                      <Label htmlFor="currentPassword">Current Password</Label>
                      <Input 
                        id="currentPassword"
                        type="password"
                        data-testid="input-current-password"
                      />
                    </div>
                    <div>
                      <Label htmlFor="newPassword">New Password</Label>
                      <Input 
                        id="newPassword"
                        type="password"
                        data-testid="input-new-password"
                      />
                    </div>
                    <div>
                      <Label htmlFor="confirmPassword">Confirm New Password</Label>
                      <Input 
                        id="confirmPassword"
                        type="password"
                        data-testid="input-confirm-password"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Button 
                    className="bg-blue-600 hover:bg-blue-700"
                    data-testid="button-save-settings"
                  >
                    Save Changes
                  </Button>
                  <Button 
                    variant="outline"
                    data-testid="button-cancel-changes"
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
