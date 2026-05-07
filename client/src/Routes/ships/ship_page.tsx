// pages/ShipPage.tsx
import { useParams, useNavigate } from "react-router";
import {
  Anchor,
  Flag,
  Calendar,
  Gauge,
  Zap,
  ArrowLeft,
  Building2,
  Ellipsis,
  Ship,
  Pen,
  Trash,
  Handshake,
  Hand,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDistanceToNow } from "date-fns";
import { useClaimShip, useDeleteShip, useShip } from "@/hooks/use_ships";
import {
  cn,
  getCountryLabel,
  getEngineTypeLabel,
  getVesselTypeLabel,
} from "@/lib/utils";
import { useMe } from "@/hooks/use_auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import toast from "react-hot-toast";

const ShipPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: ship, isLoading } = useShip(id!);
  const { mutate: claimVessel, isPending: claimPending } = useClaimShip(id!);
  const { mutate: deleteVessel, isPending: deletePending } = useDeleteShip(id!);
  const { data: me } = useMe(); // however you get current user

  const isEmployer = me?.isEmployer; // adjust to your role check
  const isAuth = ship?.ownerId === me?.user.companyId;
  const canClaim = isEmployer && !ship?.ownerId;

  if (isLoading || !ship)
    return (
      <div className="container mx-auto max-w-3xl px-4 py-8 space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-40 w-full rounded-2xl" />
        ))}
      </div>
    );

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 space-y-4">
      {/* Back */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back
        </button>
        {isAuth && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size={"icon"} variant={"ghost"}>
                <Ellipsis size={16} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Vessel's Actions</DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() => navigate(`/vessels/${ship.id}/edit`)}
              >
                <Pen />
                Edit Vessel
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {/* <DropdownMenuItem variant="destructive">
                <Hand />
                Unclaim Vessel
              </DropdownMenuItem> */}
              <DropdownMenuItem
                variant="destructive"
                onClick={() => {
                  deleteVessel(
                    {},
                    {
                      onSuccess: () => {
                        navigate("/vessels");
                        toast.success("Deleted vessel");
                      },

                      onError: () => {
                        toast.error("Failed to delete vessel");
                      },
                    },
                  );
                }}
              >
                <Trash />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      {/* Header */}
      <div className="border border-border rounded-2xl p-5 space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
              <Anchor className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">{ship.name}</h1>
              {ship.imo && (
                <p className="text-sm text-muted-foreground">IMO {ship.imo}</p>
              )}
            </div>
          </div>
          {canClaim && (
            <Button
              size="sm"
              variant="outline"
              disabled={claimPending}
              onClick={() => {
                claimVessel(
                  {},
                  {
                    onSuccess: (ship) => {
                      console.log(ship);
                      toast.success(
                        "Claimed Vessel, Please update vessel's details",
                      );
                    },
                    onError: () => {
                      toast.error("Failed to claim vessel. Try again later");
                    },
                  },
                );
              }}
            >
              Claim vessel
            </Button>
          )}
        </div>

        {/* Owner */}
        <div
          className={cn(
            "flex items-center gap-2.5 rounded-xl px-3 py-2.5 border",
            ship.company
              ? "bg-muted/40 border-border"
              : "bg-muted/20 border-dashed border-border",
          )}
        >
          <div className="w-7 h-7 rounded-lg bg-background border border-border flex items-center justify-center shrink-0">
            {ship.company?.logoUrl ? (
              <img
                src={ship.company.logoUrl}
                className="w-5 h-5 object-contain rounded"
              />
            ) : (
              <Building2 className="w-3.5 h-3.5 text-muted-foreground" />
            )}
          </div>
          {ship.company ? (
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground leading-none mb-0.5">
                Owner
              </p>
              <p className="text-sm font-medium truncate">
                {ship.company.name}
              </p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No owner registered</p>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {[
            {
              label: "Type",
              value: ship.type ? getVesselTypeLabel(ship.type) : null,
              icon: Anchor,
            },
            {
              label: "Flag",
              value: ship.flag ? getCountryLabel(ship.flag) : null,
              icon: Flag,
            },
            { label: "Build year", value: ship.year ?? null, icon: Calendar },
            {
              label: "Tonnage",
              value: ship.tonnage ? `${ship.tonnage} GT` : null,
              icon: Gauge,
            },
            {
              label: "Engine",
              value: ship.e_type ? getEngineTypeLabel(ship.e_type) : null,
              icon: Zap,
            },
            {
              label: "Engine power",
              value: ship.e_pow ? `${ship.e_pow} kW` : null,
              icon: Zap,
            },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="bg-muted/40 rounded-xl p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <Icon className="w-3 h-3 text-muted-foreground" />
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
              <p
                className={cn(
                  "text-sm font-medium",
                  !value && "text-muted-foreground",
                )}
              >
                {value ?? "—"}
              </p>
            </div>
          ))}
        </div>

        {/* Engine details row — only if any exist */}
        {(ship.e_count || ship.e_model) && (
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground border-t border-border/50 pt-3">
            {ship.e_count && (
              <span>
                {ship.e_count} engine{ship.e_count > 1 ? "s" : ""}
              </span>
            )}
            {ship.e_model && <span>Model: {ship.e_model}</span>}
          </div>
        )}

        <p className="text-xs text-muted-foreground border-t border-border/50 pt-3">
          Added{" "}
          {formatDistanceToNow(new Date(ship.createdAt), { addSuffix: true })}
        </p>
      </div>
    </div>
  );
};

export default ShipPage;
