// pages/Seafarers.tsx
import { useState } from "react";
import { positionGroups, vesselsGroups } from "@/lib/utils";
import { useProfiles } from "@/hooks/use_profile";
import PaginationControls from "@/components/pagination_controls";
import SeafarerCard from "@/components/seafarers/seafarer_card";
import ListFilters from "@/components/list_filters";
import * as z from "zod";
import type { FieldConfig } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";
import { CERTIFICATES } from "@/data/certificates";
import { COUNTRY_OPTIONS } from "@/constants";

// const positionGroups = Object.entries(groupBy(POSITIONS, "category")).map(
//   ([label, options]) => ({
//     label: label.charAt(0).toUpperCase() + label.slice(1),
//     options,
//   }),
// );

const filtersSchema = z.object({
  position: z.array(z.string()).optional(),
  citizenship: z.array(z.string()).optional(),
  certificates: z.array(z.string()).optional(),
  vesselType: z.array(z.string()).optional(),
});
type filtersFormData = z.infer<typeof filtersSchema>;

const fieldConfig: Record<keyof filtersFormData, FieldConfig> = {
  position: {
    label: "Position",
    type: "grouped-multiselect",
    placeholder: "Select position",
    description: "Based on seafarer application history",
    groupedOptions: positionGroups,
  },
  citizenship: {
    label: "Citizenship",
    placeholder: "Click and select",
    type: "multiselect",
    options: COUNTRY_OPTIONS,
  },
  certificates: {
    label: "Certificates",
    type: "multiselect",
    placeholder: "Select certificates",
    options: CERTIFICATES,
  },
  vesselType: {
    label: "Vessel Type",
    type: "grouped-multiselect",
    placeholder: "Select vessel types",
    description: "Based on seafarer's experience",
    groupedOptions: vesselsGroups,
  },
};

const SeafarersPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeFilters, setActiveFilters] = useState({});

  const { data: context, isLoading } = useProfiles(currentPage, {
    ...activeFilters,
  });

  const profiles = context?.data || [];
  const totalItems = context?.meta.total || 0;
  const totalPages = context?.meta.totalPages || 1;

  const handleSearch = (data: filtersFormData) => {
    const transformed = {
      positions: data.position?.join("/"),
      citizenships: data.citizenship?.join("/"),
      certificates: data.certificates?.join("/"),
      vesselTypes: data.vesselType?.join("/"),
    };
    setActiveFilters({ ...transformed });
    console.log("active_filters:", transformed);
    setCurrentPage(1);
  };

  const handleReset = () => {
    setActiveFilters({});
    setCurrentPage(1);
  };

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-xl font-semibold text-primary mb-6">Seafarers</h1>

      <div className="space-y-4">
        {/* Filter box */}
        <ListFilters<filtersFormData>
          onSubmit={handleSearch}
          onReset={handleReset}
          formSchema={filtersSchema}
          fieldConfig={fieldConfig}
        />

        {/* Results bar */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {totalItems} {totalItems === 1 ? "seafarer" : "seafarers"} found
          </p>
          {totalPages > 1 && (
            <PaginationControls
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>

        {/* List */}
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="w-full h-64 rounded-lg" />
            <Skeleton className="w-full h-64 rounded-lg" />
            <Skeleton className="w-full h-64 rounded-lg" />
            <Skeleton className="w-full h-64 rounded-lg" />
          </div>
        ) : profiles.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 border border-border rounded-xl text-center">
            <p className="text-sm font-medium">No seafarers found</p>
            <p className="text-xs text-muted-foreground mt-1">
              Try adjusting your filters
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {profiles.map((profile) => (
              <SeafarerCard key={profile.id} profile={profile} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-center pt-2">
            <PaginationControls
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default SeafarersPage;
