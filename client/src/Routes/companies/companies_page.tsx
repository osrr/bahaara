// pages/Companies.tsx
import { useState } from "react";
import { useCompanies } from "@/hooks/use_companies";
import PaginationControls from "@/components/pagination_controls";
import CompanyCard from "@/components/company/company_card";
import ListFilters from "@/components/list_filters";
import * as z from "zod";
import type { FieldConfig } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";

const filtersSchema = z.object({
  name: z.string().optional(),
  imo: z
    .string()
    .min(7, { error: "IMO cannot be less than 7 digits" })
    .max(7, { error: "IMO cannot be more than 7 digits" })
    .optional(),
});
type filtersFormData = z.infer<typeof filtersSchema>;

const fieldConfig: Record<keyof filtersFormData, FieldConfig> = {
  name: {
    label: "Name",
    type: "input",
    placeholder: "e.g. MSC Shipping",
  },
  imo: {
    label: "IMO",
    type: "input",
    inputType: "number",
    placeholder: "e.g. 487829895",
  },
};

const CompaniesPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeFilters, setActiveFilters] = useState({});

  const { data: context, isLoading } = useCompanies(currentPage, {
    ...activeFilters,
  });
  const companies = context?.data || [];
  const totalItems = context?.meta.total || 0;
  const totalPages = context?.meta.totalPages || 1;

  const handleSearch = (data: filtersFormData) => {
    setActiveFilters(data);
    setCurrentPage(1);
  };

  const handleReset = () => {
    setActiveFilters({});
    setCurrentPage(1);
  };

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-xl font-semibold text-primary mb-6">
        Browse Companies
      </h1>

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
            {totalItems} {totalItems === 1 ? "company" : "companies"} found
          </p>
          {totalPages > 1 && (
            <PaginationControls
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>

        {/* Company list */}
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="w-full h-64 rounded-lg" />
            <Skeleton className="w-full h-64 rounded-lg" />
            <Skeleton className="w-full h-64 rounded-lg" />
            <Skeleton className="w-full h-64 rounded-lg" />
          </div>
        ) : companies.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 border border-border rounded-xl text-center">
            <p className="text-sm font-medium">No companies found</p>
            <p className="text-xs text-muted-foreground mt-1">
              Try adjusting your filters
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {companies.map((company) => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>
        )}

        {/* Bottom pagination */}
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

export default CompaniesPage;
