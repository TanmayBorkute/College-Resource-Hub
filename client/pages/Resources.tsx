import React, { useEffect, useState, useMemo } from "react";
import { Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ResourceCard } from "@/components/ResourceCard";

interface Resource {
  id: number;
  title: string;
  department: string;
  semester: string;
  type: "Notes" | "Syllabus" | "Timetable";
  subject: string;
  description: string;
}

export const Resources: React.FC = () => {
  const [resources, setResources] = useState<Resource[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(
    null
  );
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedSemester, setSelectedSemester] = useState<string | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<number>>(new Set());
  const [showBookmarked, setShowBookmarked] = useState(false);

  // Load resources from JSON
  useEffect(() => {
    const loadResources = async () => {
      const response = await fetch("/resources.json");
      const data = await response.json();
      setResources(data);
    };
    loadResources();
  }, []);

  // Filter and search logic
  const filteredResources = useMemo(() => {
    let filtered = resources;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (resource) =>
          resource.title.toLowerCase().includes(query) ||
          resource.subject.toLowerCase().includes(query) ||
          resource.description.toLowerCase().includes(query)
      );
    }

    // Department filter
    if (selectedDepartment) {
      filtered = filtered.filter(
        (resource) => resource.department === selectedDepartment
      );
    }

    // Type filter
    if (selectedType) {
      filtered = filtered.filter((resource) => resource.type === selectedType);
    }

    // Semester filter
    if (selectedSemester) {
      filtered = filtered.filter(
        (resource) => resource.semester === selectedSemester
      );
    }

    // Bookmarked filter
    if (showBookmarked) {
      filtered = filtered.filter((resource) => bookmarkedIds.has(resource.id));
    }

    return filtered;
  }, [resources, searchQuery, selectedDepartment, selectedType, selectedSemester, showBookmarked, bookmarkedIds]);

  const departments = Array.from(new Set(resources.map((r) => r.department))).sort();
  const types = Array.from(new Set(resources.map((r) => r.type))).sort();
  const semesters = Array.from(new Set(resources.map((r) => r.semester))).sort(
    (a, b) => {
      if (a === "All") return 1;
      if (b === "All") return -1;
      return parseInt(a) - parseInt(b);
    }
  );

  const handleBookmark = (id: number) => {
    setBookmarkedIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedDepartment(null);
    setSelectedType(null);
    setSelectedSemester(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Academic Resources
          </h1>
          <p className="text-muted-foreground">
            Browse and download study materials for all departments and semesters
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input
              type="text"
              placeholder="Search by subject, title, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
            />
          </div>
        </div>

        {/* Filters Section */}
        <div className="bg-card rounded-lg border border-border p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-foreground" />
            <h2 className="text-lg font-semibold text-foreground">Filters</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* Department Filter */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Department
              </label>
              <select
                value={selectedDepartment || ""}
                onChange={(e) =>
                  setSelectedDepartment(e.target.value || null)
                }
                className="w-full px-3 py-2 rounded-md border border-border bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition"
              >
                <option value="">All Departments</option>
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            {/* Type Filter */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Resource Type
              </label>
              <select
                value={selectedType || ""}
                onChange={(e) => setSelectedType(e.target.value || null)}
                className="w-full px-3 py-2 rounded-md border border-border bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition"
              >
                <option value="">All Types</option>
                {types.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Semester Filter */}
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Semester
              </label>
              <select
                value={selectedSemester || ""}
                onChange={(e) =>
                  setSelectedSemester(e.target.value || null)
                }
                className="w-full px-3 py-2 rounded-md border border-border bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition"
              >
                <option value="">All Semesters</option>
                {semesters.map((sem) => (
                  <option key={sem} value={sem}>
                    {sem === "All" ? "All" : `Semester ${sem}`}
                  </option>
                ))}
              </select>
            </div>

            {/* Bookmarked Filter */}
            <div className="flex items-end gap-2">
              <Button
                variant={showBookmarked ? "default" : "outline"}
                onClick={() => setShowBookmarked(!showBookmarked)}
                className="w-full"
              >
                {showBookmarked ? "Showing Bookmarked" : "View All"}
              </Button>
            </div>
          </div>

          {/* Reset Filters Button */}
          {(searchQuery ||
            selectedDepartment ||
            selectedType ||
            selectedSemester ||
            showBookmarked) && (
            <Button
              variant="ghost"
              onClick={resetFilters}
              className="text-sm"
            >
              Clear All Filters
            </Button>
          )}
        </div>

        {/* Results Counter */}
        <div className="mb-6 text-sm text-muted-foreground">
          Found <span className="font-semibold">{filteredResources.length}</span>{" "}
          resource{filteredResources.length !== 1 ? "s" : ""}
        </div>

        {/* Resources Grid */}
        {filteredResources.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((resource) => (
              <ResourceCard
                key={resource.id}
                {...resource}
                onBookmark={handleBookmark}
                isBookmarked={bookmarkedIds.has(resource.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg mb-2">
              No resources found
            </p>
            <p className="text-muted-foreground text-sm">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
