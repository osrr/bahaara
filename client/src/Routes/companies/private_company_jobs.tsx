import RenderField from "@/components/inputs/render_field";
import CompanyJobCard from "@/components/jobs/company_job_card";
import JobCard from "@/components/jobs/job_card";
import Loader from "@/components/loader";
import PaginationControls from "@/components/pagination_controls";
import { POSITIONS } from "@/data/department_positions";
import { VESSEL_TYPES } from "@/data/ship_types";
import { useCompanyByUserId, useCompanyContext } from "@/hooks/use_companies";
import { cn, groupBy } from "@/lib/utils";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router";

const JOBS_PER_PAGE = 10;

const positionGroups = Object.entries(groupBy(POSITIONS, "category")).map(
  ([label, options]) => ({
    label: label.charAt(0).toUpperCase() + label.slice(1),
    options,
  }),
);

const vesselTypeGroups = Object.entries(groupBy(VESSEL_TYPES, "category")).map(
  ([label, options]) => ({
    label: label.charAt(0).toUpperCase() + label.slice(1),
    options,
  }),
);

const PrivateCompanyJobs = () => {
  const params = useParams();
  const { data: context, isLoading } = useCompanyContext(params.companyId!);
  const [currentPage, setCurrentPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(true);
  const company = context?.company;
  const jobs = context?.jobs;

  const { control, watch, reset } = useForm({
    defaultValues: {
      name: "",
      position: "",
      status: "",
      vesselType: "",
    },
  });

  const filters = watch();
  const hasActiveFilters = Object.values(filters).some((v) => v !== "");
  const activeFilterCount = Object.values(filters).filter(
    (v) => v !== "",
  ).length;

  const handleReset = () => {
    reset();
    setCurrentPage(1);
  };

  const filtered = useMemo(() => {
    if (!jobs) return [];
    return jobs.filter((job) => {
      if (
        filters.name &&
        !job.name.toLowerCase().includes(filters.name.toLowerCase())
      )
        return false;
      if (filters.position && job.position !== filters.position) return false;
      if (filters.status && job.status !== filters.status) return false;
      if (filters.vesselType && job.ship?.type !== filters.vesselType)
        return false;
      return true;
    });
  }, [jobs, filters]);

  const totalPages = Math.ceil(filtered.length / JOBS_PER_PAGE);

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * JOBS_PER_PAGE;
    return filtered.slice(start, start + JOBS_PER_PAGE);
  }, [filtered, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  if (isLoading || !company) return <Loader />;

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      {/* Page header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-sm font-semibold shrink-0">
          {company.name
            .split(" ")
            .map((w: string) => w[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()}
        </div>
        <div>
          <h1 className="text-lg font-semibold">{company.name}</h1>
          <p className="text-xs text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? "job" : "jobs"} posted
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Filter box */}
        <div className="border border-border rounded-xl bg-background">
          <div
            className="flex items-center justify-between px-4 py-3 cursor-pointer"
            onClick={() => setFiltersOpen((prev) => !prev)}
          >
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium">Filters</span>
              {activeFilterCount > 0 && (
                <span className="text-xs bg-primary text-primary-foreground rounded-full px-1.5 py-0.5 leading-none">
                  {activeFilterCount}
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleReset();
                  }}
                  className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
                >
                  <X className="w-3 h-3" />
                  Reset
                </button>
              )}
              <ChevronDown
                className={cn(
                  "w-4 h-4 text-muted-foreground transition-transform duration-200",
                  filtersOpen && "rotate-180",
                )}
              />
            </div>
          </div>

          {filtersOpen && (
            <div className="px-4 pb-4 border-t border-border pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <RenderField
                fieldKey="name"
                control={control}
                config={{
                  label: "Job title",
                  type: "input",
                  placeholder: "e.g. Marine Engineer",
                }}
              />
              <RenderField
                fieldKey="position"
                control={control}
                config={{
                  label: "Position",
                  type: "grouped-select",
                  placeholder: "Any position",
                  groupedOptions: positionGroups,
                }}
              />
              <RenderField
                fieldKey="status"
                control={control}
                config={{
                  label: "Status",
                  type: "select",
                  placeholder: "Any status",
                  options: [
                    { value: "OPEN", label: "Open" },
                    { value: "CLOSED", label: "Closed" },
                  ],
                }}
              />
              <RenderField
                fieldKey="vesselType"
                control={control}
                config={{
                  label: "Vessel type",
                  type: "grouped-select",
                  placeholder: "Any vessel",
                  groupedOptions: vesselTypeGroups,
                }}
              />
            </div>
          )}
        </div>

        {/* Results bar */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? "job" : "jobs"} found
          </p>
          {totalPages > 1 && (
            <PaginationControls
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>

        {/* Job list */}
        {paginated.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 border border-border rounded-xl text-center">
            <p className="text-sm font-medium">No jobs found</p>
            <p className="text-xs text-muted-foreground mt-1">
              Try adjusting your filters
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {context.isOwner
              ? paginated.map((job) => (
                  <CompanyJobCard key={job.id} company={company} job={job} />
                ))
              : paginated.map((job) => (
                  <JobCard key={job.id} company={company} job={job} />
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

export default PrivateCompanyJobs;
