import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import type { InternshipFilters } from '@/types';

interface SearchFiltersProps {
  filters: InternshipFilters;
  onFiltersChange: (filters: InternshipFilters) => void;
  onSearch: () => void;
}

export default function SearchFilters({ filters, onFiltersChange, onSearch }: SearchFiltersProps) {
  const [localFilters, setLocalFilters] = useState<InternshipFilters>(filters);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleFilterChange = (key: keyof InternshipFilters, value: any) => {
    const updated = { ...localFilters, [key]: value };
    setLocalFilters(updated);
    onFiltersChange(updated);
  };

  const handleWorkTypeChange = (workType: string, checked: boolean) => {
    const currentWorkTypes = localFilters.workType || [];
    const updated = checked
      ? [...currentWorkTypes, workType]
      : currentWorkTypes.filter(type => type !== workType);
    handleFilterChange('workType', updated);
  };

  const handleCompanyTypeChange = (companyType: string, checked: boolean) => {
    const currentTypes = localFilters.companyType || [];
    const updated = checked
      ? [...currentTypes, companyType]
      : currentTypes.filter(type => type !== companyType);
    handleFilterChange('companyType', updated);
  };

  return (
    <div className="space-y-6">
      {/* Main Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-2">
            <Label className="block text-sm font-medium text-gray-700 mb-2">
              Search
            </Label>
            <div className="relative">
              <Input
                type="text"
                placeholder="Job title, company, or keywords..."
                value={localFilters.search || ''}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="pl-10"
                data-testid="input-search"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </div>
          
          <div>
            <Label className="block text-sm font-medium text-gray-700 mb-2">
              Location
            </Label>
            <Select
              value={localFilters.location || ''}
              onValueChange={(value) => handleFilterChange('location', value === 'all' ? '' : value)}
              data-testid="select-location"
            >
              <SelectTrigger>
                <SelectValue placeholder="All Locations" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="remote">Remote</SelectItem>
                <SelectItem value="mumbai">Mumbai</SelectItem>
                <SelectItem value="delhi">Delhi</SelectItem>
                <SelectItem value="bangalore">Bangalore</SelectItem>
                <SelectItem value="pune">Pune</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label className="block text-sm font-medium text-gray-700 mb-2">
              Role
            </Label>
            <Select
              value={localFilters.role || ''}
              onValueChange={(value) => handleFilterChange('role', value === 'all' ? '' : value)}
              data-testid="select-role"
            >
              <SelectTrigger>
                <SelectValue placeholder="All Roles" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="software">Software Development</SelectItem>
                <SelectItem value="design">Design</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="hr">Human Resources</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label className="block text-sm font-medium text-gray-700 mb-2">
              Duration
            </Label>
            <Select
              value={localFilters.duration || ''}
              onValueChange={(value) => handleFilterChange('duration', value === 'any' ? '' : value)}
              data-testid="select-duration"
            >
              <SelectTrigger>
                <SelectValue placeholder="Any Duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any Duration</SelectItem>
                <SelectItem value="1-3 months">1-3 months</SelectItem>
                <SelectItem value="3-6 months">3-6 months</SelectItem>
                <SelectItem value="6+ months">6+ months</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="mt-4 flex flex-wrap gap-4 items-end">
          <div>
            <Label className="block text-sm font-medium text-gray-700 mb-2">
              Stipend Range
            </Label>
            <div className="flex items-center space-x-2">
              <Input
                type="number"
                placeholder="Min"
                value={localFilters.minStipend || ''}
                onChange={(e) => handleFilterChange('minStipend', e.target.value ? parseInt(e.target.value) : undefined)}
                className="w-24"
                data-testid="input-min-stipend"
              />
              <span className="text-gray-500">to</span>
              <Input
                type="number"
                placeholder="Max"
                value={localFilters.maxStipend || ''}
                onChange={(e) => handleFilterChange('maxStipend', e.target.value ? parseInt(e.target.value) : undefined)}
                className="w-24"
                data-testid="input-max-stipend"
              />
            </div>
          </div>
          
          <Button 
            onClick={onSearch} 
            className="bg-blue-600 hover:bg-blue-700"
            data-testid="button-search"
          >
            <Search className="mr-2 h-4 w-4" />
            Search
          </Button>
        </div>
      </div>

      {/* Advanced Filters Sidebar */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3">Company Type</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="startup"
                  checked={(localFilters.companyType || []).includes('startup')}
                  onCheckedChange={(checked) => handleCompanyTypeChange('startup', !!checked)}
                  data-testid="checkbox-startup"
                />
                <Label htmlFor="startup" className="text-sm text-gray-600">
                  Startup
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="mnc"
                  checked={(localFilters.companyType || []).includes('mnc')}
                  onCheckedChange={(checked) => handleCompanyTypeChange('mnc', !!checked)}
                  data-testid="checkbox-mnc"
                />
                <Label htmlFor="mnc" className="text-sm text-gray-600">
                  MNC
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="government"
                  checked={(localFilters.companyType || []).includes('government')}
                  onCheckedChange={(checked) => handleCompanyTypeChange('government', !!checked)}
                  data-testid="checkbox-government"
                />
                <Label htmlFor="government" className="text-sm text-gray-600">
                  Government
                </Label>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-3">Work Type</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remote"
                  checked={(localFilters.workType || []).includes('remote')}
                  onCheckedChange={(checked) => handleWorkTypeChange('remote', !!checked)}
                  data-testid="checkbox-remote"
                />
                <Label htmlFor="remote" className="text-sm text-gray-600">
                  Remote
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="onsite"
                  checked={(localFilters.workType || []).includes('onsite')}
                  onCheckedChange={(checked) => handleWorkTypeChange('onsite', !!checked)}
                  data-testid="checkbox-onsite"
                />
                <Label htmlFor="onsite" className="text-sm text-gray-600">
                  On-site
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="hybrid"
                  checked={(localFilters.workType || []).includes('hybrid')}
                  onCheckedChange={(checked) => handleWorkTypeChange('hybrid', !!checked)}
                  data-testid="checkbox-hybrid"
                />
                <Label htmlFor="hybrid" className="text-sm text-gray-600">
                  Hybrid
                </Label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
