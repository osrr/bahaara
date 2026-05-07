import { useState } from "react";
import { Field, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import CreateShipForm from "./create_ship_form";
import { ScrollArea } from "../ui/scroll-area";
import { Check, Ship as ShipIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useShips } from "@/hooks/use_ships";
import type { Ship } from "@shared/types";
import { Button } from "../ui/button";
import { useNavigate } from "react-router";

interface ShipLookupProps {
  ownerId?: string;
  onShipSelected: (shipId: string) => void;
  variant?: "default" | "compact";
}

const ShipLookup = ({
  ownerId,
  onShipSelected,
  variant = "default",
}: ShipLookupProps) => {
  const navigate = useNavigate();
  const [imo, setImo] = useState("");
  const [shipName, setShipName] = useState("");
  const [selectedShip, setSelectedShip] = useState<Ship | null>(null);

  const { data, isLoading } = useShips(1, { ownerId });

  const filtered = (data?.data ?? []).filter((ship: Ship) => {
    const matchesImo = ship.imo?.toString().includes(imo.trim());
    const matchesName = ship.name
      .toUpperCase()
      .includes(shipName.toUpperCase().trim());
    return matchesImo && matchesName;
  });

  const handleSelect = (ship: Ship) => {
    setSelectedShip(ship);
    onShipSelected(ship.id);
  };

  if (variant === "compact") {
    return (
      <div className="space-y-3">
        {/* Selected banner */}
        {selectedShip ? (
          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-green-50 border border-green-100">
            <div className="flex items-center gap-2">
              <ShipIcon className="w-3.5 h-3.5 text-green-600 shrink-0" />
              <span className="text-xs font-medium text-green-800 truncate">
                {selectedShip.name}
              </span>
              <span className="text-xs text-green-600 shrink-0">
                IMO {selectedShip.imo}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedShip(null);
                onShipSelected("");
              }}
              className="text-xs text-green-600 hover:text-green-800 transition-colors shrink-0 ml-2"
            >
              Change
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <Field>
              <FieldLabel className="text-xs">IMO</FieldLabel>
              <Input
                value={imo}
                onChange={(e) => setImo(e.target.value)}
                placeholder="e.g. 9397339"
                className="h-8 text-xs"
              />
            </Field>
            <Field>
              <FieldLabel className="text-xs">Vessel name</FieldLabel>
              <Input
                value={shipName}
                onChange={(e) => setShipName(e.target.value)}
                placeholder="e.g. Al Rekayyat"
                className="h-8 text-xs"
              />
            </Field>
          </div>
        )}

        {/* List — only show when no ship selected */}
        {!selectedShip && (
          <div className="border border-border rounded-lg overflow-hidden">
            {isLoading ? (
              <div className="flex items-center justify-center py-5 text-xs text-muted-foreground">
                Loading vessels...
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-5 gap-1">
                <p className="text-xs text-muted-foreground">
                  No vessels found
                </p>
                <p className="text-xs text-muted-foreground">
                  Try a different search or create one
                </p>
              </div>
            ) : (
              <ScrollArea className="max-h-36">
                <div className="divide-y divide-border">
                  {filtered.map((ship: Ship) => {
                    const isSelected = selectedShip === ship.id;
                    return (
                      <button
                        key={ship.id}
                        type="button"
                        onClick={() => handleSelect(ship)}
                        className={cn(
                          "w-full flex items-center justify-between px-3 py-2 text-left hover:bg-muted/50 transition-colors",
                          isSelected && "bg-muted",
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                            <ShipIcon className="w-3 h-3 text-primary" />
                          </div>
                          <div>
                            <p className="text-xs font-medium">{ship.name}</p>
                            <p className="text-xs text-muted-foreground">
                              IMO {ship.imo}
                            </p>
                          </div>
                        </div>
                        {isSelected && (
                          <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </ScrollArea>
            )}
          </div>
        )}
      </div>
    );
  }

  // default variant — unchanged
  return (
    <div className="col-span-full border border-border rounded-xl p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold">Select vessel</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Search from existing vessels or add a new one
          </p>
        </div>
        {/* <CreateShipForm onCreated={(shipId) => onShipSelected(shipId)} /> */}
        <Button variant={"outline"} onClick={() => navigate("/vessels/create")}>
          Create Vessel
        </Button>
      </div>

      {selectedShip && (
        <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-green-50 border border-green-100">
          <div className="flex items-center gap-2">
            <ShipIcon className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-800">
              {selectedShip.name}
            </span>
            <span className="text-xs text-green-600">
              IMO {selectedShip.imo}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedShip(null);
              onShipSelected("");
            }}
            className="text-xs text-green-600 hover:text-green-800 transition-colors"
          >
            Change
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <Field>
          <FieldLabel>Filter by IMO</FieldLabel>
          <Input
            value={imo}
            onChange={(e) => setImo(e.target.value)}
            placeholder="e.g. 9397339"
          />
        </Field>
        <Field>
          <FieldLabel>Filter by name</FieldLabel>
          <Input
            value={shipName}
            onChange={(e) => setShipName(e.target.value)}
            placeholder="e.g. Al Rekayyat"
          />
        </Field>
      </div>

      <div className="border border-border rounded-lg overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center py-8 text-sm text-muted-foreground">
            Loading vessels...
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 gap-1">
            <p className="text-sm text-muted-foreground">No vessels found</p>
            <p className="text-xs text-muted-foreground">
              Try a different search or create a new one
            </p>
          </div>
        ) : (
          <ScrollArea className="max-h-64">
            <div className="divide-y divide-border">
              {filtered.map((ship: Ship) => {
                const isSelected = selectedShip?.id === ship.id;
                return (
                  <button
                    key={ship.id}
                    type="button"
                    onClick={() => handleSelect(ship)}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-3 text-left hover:bg-muted/50 transition-colors",
                      isSelected && "bg-muted",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <ShipIcon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{ship.name}</p>
                        <p className="text-xs text-muted-foreground">
                          IMO {ship.imo}
                        </p>
                      </div>
                    </div>
                    {isSelected && (
                      <Check className="w-4 h-4 text-primary shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </ScrollArea>
        )}
      </div>
    </div>
  );
};

export default ShipLookup;
