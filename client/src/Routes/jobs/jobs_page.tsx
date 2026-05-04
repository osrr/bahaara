import { useState } from "react";
import JobCard from "@/components/jobs/job_card";
import PaginationControls from "@/components/pagination_controls";
import type { FieldConfig } from "@/types";
import { useJobs } from "@/hooks/use_jobs";
import { positionGroups, vesselsGroups } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import ListFilters from "@/components/list_filters";
import * as z from "zod";
import { TRADING_AREAS } from "@/data/trading_areas";

const filtersSchema = z.object({
  position: z.array(z.string()).optional(),
  duration: z.array(z.string()).optional(),
  trad_area: z.array(z.string()).optional(),
  vesselType: z.array(z.string()).optional(),
});
type filtersFormData = z.infer<typeof filtersSchema>;

const fieldConfig: Record<keyof filtersFormData, FieldConfig> = {
  position: {
    label: "Position",
    type: "grouped-multiselect",
    placeholder: "Select position",
    groupedOptions: positionGroups,
  },
  duration: {
    label: "Duration",
    type: "multiselect",
    placeholder: "Select a duration",
    description: "Duration by months",
    options: [
      { value: "0/3", label: "0 - 3" },
      { value: "3/6", label: "4 - 6" },
      { value: "6/8", label: "7 - 8" },
      { value: "8/12", label: "9 - 12" },
    ],
  },
  trad_area: {
    label: "Trading Area",
    type: "multiselect",
    options: TRADING_AREAS,
    placeholder: "Select area",
  },
  vesselType: {
    label: "Vessel Type",
    type: "grouped-multiselect",
    placeholder: "Select vessel type",
    groupedOptions: vesselsGroups,
  },
};

const JobsPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeFilters, setActiveFilters] = useState({});

  const { data: context, isLoading } = useJobs(currentPage, {
    ...activeFilters,
  });
  const jobs = context?.data || [];
  const totalItems = context?.meta.total || 0;
  const totalPages = context?.meta.totalPages || 1;

  const handleSearch = (data: filtersFormData) => {
    const transformed = {
      position: data.position?.join("/"),
      vesselType: data.vesselType?.join("/"),
      trad_area: data.trad_area?.join("/"),
      duration: data.duration?.join("."),
    };
    setActiveFilters({ ...transformed });
    // console.log("active_filters:", transformed);
    setCurrentPage(1);
  };

  const handleReset = () => {
    setActiveFilters({});
    setCurrentPage(1);
  };

  const handlePageChange = (val: number) => {
    // console.log("PARENT RECEIVED VAL:", val);
    setCurrentPage(val);
  };

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-xl font-semibold text-primary mb-6">Browse jobs</h1>

      <div className="space-y-4">
        <ListFilters<filtersFormData>
          onSubmit={handleSearch}
          onReset={handleReset}
          formSchema={filtersSchema}
          fieldConfig={fieldConfig}
        />

        {/* Results bar */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground min-w-fit">
            {totalItems} {totalItems === 1 ? "job" : "jobs"} found
          </p>
          {totalPages > 1 && (
            <PaginationControls
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </div>

        {/* Job list */}
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="w-full h-72 rounded-lg" />
            <Skeleton className="w-full h-72 rounded-lg" />
            <Skeleton className="w-full h-72 rounded-lg" />
          </div>
        ) : jobs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 border border-border rounded-xl text-center">
            <p className="text-sm font-medium">No jobs found</p>
            <p className="text-xs text-muted-foreground mt-1">
              Try adjusting your filters
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} company={job.company} />
            ))}
          </div>
        )}

        {/* Bottom pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center pt-2">
            <PaginationControls
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default JobsPage;
