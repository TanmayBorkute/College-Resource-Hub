import React, { useState } from "react";
import { Button } from "./ui/button";
import { Bookmark, Download, Eye } from "lucide-react";

interface ResourceCardProps {
  id: number;
  title: string;
  department: string;
  semester: string;
  type: "Notes" | "Syllabus" | "Timetable";
  subject: string;
  description: string;
  onBookmark?: (id: number) => void;
  isBookmarked?: boolean;
}

export const ResourceCard: React.FC<ResourceCardProps> = ({
  id,
  title,
  department,
  semester,
  type,
  subject,
  description,
  onBookmark,
  isBookmarked = false,
}) => {
  const getTypeColor = (resourceType: string) => {
    switch (resourceType) {
      case "Notes":
        return "bg-blue-100 text-blue-700";
      case "Syllabus":
        return "bg-purple-100 text-purple-700";
      case "Timetable":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getDepartmentColor = (dept: string) => {
    const colors: Record<string, string> = {
      CSE: "bg-amber-100 text-amber-700",
      IT: "bg-indigo-100 text-indigo-700",
      BCA: "bg-rose-100 text-rose-700",
    };
    return colors[dept] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="bg-white border border-border rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden flex flex-col">
      <div className="p-5 flex-grow">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-semibold text-lg text-foreground leading-tight flex-1 pr-2">
            {title}
          </h3>
        </div>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(type)}`}
          >
            {type}
          </span>
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getDepartmentColor(department)}`}
          >
            {department}
          </span>
        </div>

        <div className="text-sm text-muted-foreground space-y-1">
          <p>
            <span className="font-medium">Subject:</span> {subject}
          </p>
          <p>
            <span className="font-medium">Semester:</span> {semester}
          </p>
        </div>
      </div>

      <div className="bg-secondary/20 px-5 py-4 border-t border-border flex gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 text-xs"
          onClick={() => {}}
        >
          <Eye className="w-4 h-4" />
          View
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="flex-1 text-xs"
          onClick={() => {}}
        >
          <Download className="w-4 h-4" />
          Download
        </Button>
        <Button
          variant={isBookmarked ? "default" : "outline"}
          size="sm"
          className="flex-shrink-0"
          onClick={() => onBookmark?.(id)}
        >
          <Bookmark
            className="w-4 h-4"
            fill={isBookmarked ? "currentColor" : "none"}
          />
        </Button>
      </div>
    </div>
  );
};
