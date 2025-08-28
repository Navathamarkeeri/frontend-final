import { useState } from 'react';
import { MapPin, Clock, DollarSign, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import type { Internship } from '@/types';
import { cn } from '@/lib/utils';

interface InternshipCardProps {
  internship: Internship;
  isSaved?: boolean;
  onSave?: (internshipId: string) => void;
  onUnsave?: (internshipId: string) => void;
  onApply?: (internshipId: string) => void;
  onViewDetails?: (internshipId: string) => void;
}

export default function InternshipCard({
  internship,
  isSaved = false,
  onSave,
  onUnsave,
  onApply,
  onViewDetails,
}: InternshipCardProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleSaveToggle = async () => {
    setIsLoading(true);
    try {
      if (isSaved && onUnsave) {
        await onUnsave(internship.id);
      } else if (!isSaved && onSave) {
        await onSave(internship.id);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const formatStipend = (stipend: number | null) => {
    if (!stipend) return 'Not specified';
    return `₹${stipend.toLocaleString()}/month`;
  };

  const formatDate = (date: Date | null) => {
    if (!date) return 'Not specified';
    const now = new Date();
    const diffTime = now.getTime() - new Date(date).getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Posted 1 day ago';
    if (diffDays < 7) return `Posted ${diffDays} days ago`;
    if (diffDays < 14) return 'Posted 1 week ago';
    return `Posted ${Math.ceil(diffDays / 7)} weeks ago`;
  };

  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <h3 
                className="text-xl font-semibold text-gray-900 hover:text-blue-600 cursor-pointer"
                onClick={() => onViewDetails?.(internship.id)}
                data-testid={`title-${internship.id}`}
              >
                {internship.title}
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSaveToggle}
                disabled={isLoading}
                className="text-gray-400 hover:text-red-500 p-1"
                data-testid={`button-save-${internship.id}`}
              >
                <Heart 
                  className={cn(
                    "h-5 w-5",
                    isSaved ? "fill-red-500 text-red-500" : "text-gray-400"
                  )} 
                />
              </Button>
            </div>
            <p className="text-blue-600 font-medium mb-2" data-testid={`company-${internship.id}`}>
              {internship.company}
            </p>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-3">
              <span className="flex items-center" data-testid={`location-${internship.id}`}>
                <MapPin className="h-4 w-4 mr-1" />
                {internship.location}
              </span>
              <span className="flex items-center" data-testid={`duration-${internship.id}`}>
                <Clock className="h-4 w-4 mr-1" />
                {internship.duration}
              </span>
              <span className="flex items-center" data-testid={`stipend-${internship.id}`}>
                <DollarSign className="h-4 w-4 mr-1" />
                {formatStipend(internship.stipend)}
              </span>
            </div>
            
            <p className="text-gray-600 mb-3 line-clamp-2" data-testid={`description-${internship.id}`}>
              {internship.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-3">
              {internship.skills?.map((skill, index) => (
                <Badge 
                  key={index} 
                  variant="secondary" 
                  className="bg-blue-100 text-blue-800"
                  data-testid={`skill-${internship.id}-${index}`}
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="flex justify-between items-center pt-4 border-t border-gray-200">
        <span 
          className="text-sm text-gray-500"
          data-testid={`posted-date-${internship.id}`}
        >
          {formatDate(internship.postedAt)}
        </span>
        <div className="space-x-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => onViewDetails?.(internship.id)}
            data-testid={`button-view-details-${internship.id}`}
          >
            View Details
          </Button>
          <Button 
            size="sm"
            onClick={() => onApply?.(internship.id)}
            className="bg-blue-600 hover:bg-blue-700"
            data-testid={`button-apply-${internship.id}`}
          >
            Apply Now
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
