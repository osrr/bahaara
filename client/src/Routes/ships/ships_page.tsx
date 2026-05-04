// pages/Ships.tsx
import { useState, useMemo, useEffect } from "react";
import { useForm } from "react-hook-form";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { cn, groupBy, vesselsGroups } from "@/lib/utils";
import { VESSEL_TYPES } from "@/data/ship_types";
import { useShips } from "@/hooks/use_ships";
import Loader from "@/components/loader";
import RenderField from "@/components/inputs/render_field";
import PaginationControls from "@/components/pagination_controls";
import ShipCard from "@/components/ships/ship_card";
import ListFilters from "@/components/list_filters";
import * as z from "zod";
import type { FieldConfig } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";

const SHIPS_PER_PAGE = 12; // 12 works better for grid

const vesselTypeGroups = Object.entries(groupBy(VESSEL_TYPES, "category")).map(
  ([label, options]) => ({
    label: label.charAt(0).toUpperCase() + label.slice(1),
    options,
  }),
);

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
    label: "Vessel's name",
    type: "input",
    placeholder: "e.g. Al Rekayyat",
  },
  imo: {
    label: "IMO",
    type: "input",
    inputType: "number",
    placeholder: "e.g. 487829895",
  },
};

const ShipsPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeFilters, setActiveFilters] = useState({});

  const { data: context, isLoading } = useShips(currentPage, {
    ...activeFilters,
  });

  const ships = context?.data || [];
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
      <h1 className="text-xl font-semibold text-primary mb-6">Vessels</h1>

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
            {totalItems} {totalItems === 1 ? "vessel" : "vessels"} found
          </p>
          {totalPages > 1 && (
            <PaginationControls
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="w-full h-64 rounded-lg" />
          </div>
        ) : ships.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 border border-border rounded-xl text-center">
            <p className="text-sm font-medium">No vessels found</p>
            <p className="text-xs text-muted-foreground mt-1">
              Try adjusting your filters
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ships.map((ship) => (
              <ShipCard key={ship.id} ship={ship} />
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

export default ShipsPage;
