import { Link } from 'wouter';
import { Search, FileText, Bookmark, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-bold text-gray-900 sm:text-5xl md:text-6xl">
                  <span className="block xl:inline">Find Your Dream</span>{' '}
                  <span className="block text-blue-600 xl:inline">Internship</span>
                </h1>
                <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Discover amazing internship opportunities and create professional resumes with our all-in-one platform. Start your career journey today.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start gap-3">
                  <Link href="/internships">
                    <Button 
                      size="lg" 
                      className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700"
                      data-testid="button-search-internships"
                    >
                      <Search className="mr-2 h-5 w-5" />
                      Search Internships
                    </Button>
                  </Link>
                  <Link href="/resume-builder">
                    <Button 
                      size="lg" 
                      variant="outline" 
                      className="w-full sm:w-auto mt-3 sm:mt-0 bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-200"
                      data-testid="button-create-resume"
                    >
                      <FileText className="mr-2 h-5 w-5" />
                      Create Resume
                    </Button>
                  </Link>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <img
            className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full"
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80"
            alt="Professional team collaboration"
          />
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">
              Features
            </h2>
            <p className="mt-2 text-3xl leading-8 font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need to kickstart your career
            </p>
          </div>

          <div className="mt-10">
            <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
              <div className="relative">
                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                  <Search className="h-6 w-6" />
                </div>
                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">
                  Smart Search
                </p>
                <p className="mt-2 ml-16 text-base text-gray-500">
                  Find internships tailored to your skills and preferences with advanced filtering options.
                </p>
              </div>

              <div className="relative">
                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                  <FileText className="h-6 w-6" />
                </div>
                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">
                  Resume Builder
                </p>
                <p className="mt-2 ml-16 text-base text-gray-500">
                  Create professional resumes with our easy-to-use builder and multiple templates.
                </p>
              </div>

              <div className="relative">
                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                  <Bookmark className="h-6 w-6" />
                </div>
                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">
                  Save Favorites
                </p>
                <p className="mt-2 ml-16 text-base text-gray-500">
                  Bookmark internships and resumes to access them later from your profile.
                </p>
              </div>

              <div className="relative">
                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                  <Smartphone className="h-6 w-6" />
                </div>
                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">
                  Mobile Friendly
                </p>
                <p className="mt-2 ml-16 text-base text-gray-500">
                  Access all features on any device with our responsive design.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
