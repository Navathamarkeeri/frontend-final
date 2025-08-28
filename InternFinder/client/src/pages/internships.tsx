import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import SearchFilters from '@/components/internships/search-filters';
import InternshipCard from '@/components/internships/internship-card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { internshipAPI, savedInternshipsAPI } from '@/lib/api';
import type { InternshipFilters } from '@/types';
import { useToast } from '@/hooks/use-toast';

export default function Internships() {
  const { toast } = useToast();
  const [filters, setFilters] = useState<InternshipFilters>({});
  const [currentPage, setCurrentPage] = useState(1);
  const [savedInternshipIds, setSavedInternshipIds] = useState<string[]>([]);
  const pageSize = 10;

  // Mock user ID - in real app this would come from auth context
  const userId = "mock-user-id";

  const {
    data: internshipsData,
    isLoading: internshipsLoading,
    refetch: refetchInternships,
  } = useQuery({
    queryKey: ['/api/internships', filters, currentPage],
    queryFn: () =>
      internshipAPI.search({
        ...filters,
        limit: pageSize,
        offset: (currentPage - 1) * pageSize,
      }),
  });

  const { data: savedInternships } = useQuery({
    queryKey: ['/api/saved-internships', userId],
    queryFn: () => savedInternshipsAPI.getAll(userId),
  });

  useEffect(() => {
    if (savedInternships) {
      setSavedInternshipIds(savedInternships.map((si: any) => si.internshipId));
    }
  }, [savedInternships]);

  const handleFiltersChange = (newFilters: InternshipFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleSearch = () => {
    refetchInternships();
  };

  const handleSaveInternship = async (internshipId: string) => {
    try {
      await savedInternshipsAPI.save(userId, internshipId);
      setSavedInternshipIds(prev => [...prev, internshipId]);
      toast({
        title: "Internship Saved",
        description: "The internship has been added to your saved list.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save internship. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleUnsaveInternship = async (internshipId: string) => {
    try {
      await savedInternshipsAPI.remove(userId, internshipId);
      setSavedInternshipIds(prev => prev.filter(id => id !== internshipId));
      toast({
        title: "Internship Removed",
        description: "The internship has been removed from your saved list.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to remove internship. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleApply = (internshipId: string) => {
    // In a real app, this would redirect to application page or open a modal
    toast({
      title: "Application Started",
      description: "Redirecting to application form...",
    });
  };

  const handleViewDetails = (internshipId: string) => {
    // In a real app, this would redirect to internship details page
    toast({
      title: "View Details",
      description: "Opening internship details...",
    });
  };

  const totalPages = internshipsData ? Math.ceil(internshipsData.total / pageSize) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Find Internships</h1>
        <p className="mt-2 text-gray-600">Discover your next career opportunity</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="lg:w-80 flex-shrink-0">
          <SearchFilters
            filters={filters}
            onFiltersChange={handleFiltersChange}
            onSearch={handleSearch}
          />
        </div>

        {/* Results List */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600" data-testid="results-count">
              {internshipsData ? (
                <>
                  <span className="font-medium">{internshipsData.total}</span> internships found
                </>
              ) : (
                'Loading...'
              )}
            </p>
            <Select
              value={filters.sortBy || 'relevance'}
              onValueChange={(value) => handleFiltersChange({ ...filters, sortBy: value === 'relevance' ? undefined : value })}
              data-testid="select-sort"
            >
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by Relevance" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Sort by Relevance</SelectItem>
                <SelectItem value="date">Latest First</SelectItem>
                <SelectItem value="stipend">Highest Stipend</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {internshipsLoading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2 mb-4" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-full mb-4" />
                  <div className="flex gap-2 mb-4">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-20" />
                    <Skeleton className="h-6 w-24" />
                  </div>
                  <div className="flex justify-between">
                    <Skeleton className="h-4 w-24" />
                    <div className="flex gap-2">
                      <Skeleton className="h-8 w-24" />
                      <Skeleton className="h-8 w-24" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : internshipsData?.internships.length === 0 ? (
            <div className="text-center py-12" data-testid="no-results">
              <p className="text-gray-500 text-lg">No internships found matching your criteria.</p>
              <p className="text-gray-400 mt-2">Try adjusting your filters or search terms.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {internshipsData?.internships.map((internship) => (
                <InternshipCard
                  key={internship.id}
                  internship={internship}
                  isSaved={savedInternshipIds.includes(internship.id)}
                  onSave={handleSaveInternship}
                  onUnsave={handleUnsaveInternship}
                  onApply={handleApply}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-8">
              <nav className="flex space-x-2" data-testid="pagination">
                <Button
                  variant="outline"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                  data-testid="button-previous"
                >
                  Previous
                </Button>
                {[...Array(Math.min(totalPages, 5))].map((_, i) => {
                  const page = i + Math.max(1, currentPage - 2);
                  if (page > totalPages) return null;
                  
                  return (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      onClick={() => setCurrentPage(page)}
                      className={currentPage === page ? "bg-blue-600 hover:bg-blue-700" : ""}
                      data-testid={`button-page-${page}`}
                    >
                      {page}
                    </Button>
                  );
                })}
                <Button
                  variant="outline"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                  data-testid="button-next"
                >
                  Next
                </Button>
              </nav>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
