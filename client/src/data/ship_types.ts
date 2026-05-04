import { groupBy } from "@/lib/utils";

export const VESSEL_TYPES = [
  { value: "BULK_CARRIER", label: "Bulk Carrier", category: "dry_cargo" },
  { value: "CEMENT_CARRIER", label: "Cement Carrier", category: "dry_cargo" },
  { value: "COASTER", label: "Coaster", category: "dry_cargo" },
  { value: "CONTAINER_SHIP", label: "Container Ship", category: "dry_cargo" },
  {
    value: "DRY_CARGO_VESSEL",
    label: "Dry Cargo Vessel",
    category: "dry_cargo",
  },
  {
    value: "GENERAL_CARGO_VESSEL",
    label: "General Cargo Vessel",
    category: "dry_cargo",
  },
  {
    value: "HEAVY_LIFT_VESSEL",
    label: "Heavy Lift Vessel",
    category: "dry_cargo",
  },
  {
    value: "LASH_BARGE_CARRIER",
    label: "Lash/Barge Carrier",
    category: "dry_cargo",
  },
  {
    value: "LIVESTOCK_CARRIER",
    label: "Livestock Carrier",
    category: "dry_cargo",
  },
  { value: "OBO", label: "OBO", category: "dry_cargo" },
  { value: "REEFER", label: "Reefer", category: "dry_cargo" },
  { value: "RO_RO", label: "RO-RO", category: "dry_cargo" },
  { value: "CAR_CARRIER", label: "Car Carrier", category: "dry_cargo" },
  { value: "TIMBER_CARRIER", label: "Timber Carrier", category: "dry_cargo" },

  { value: "BUNKERING_VESSEL", label: "Bunkering Vessel", category: "tanker" },
  { value: "CHEMICAL_TANKER", label: "Chemical Tanker", category: "tanker" },
  {
    value: "CHEMICAL_OIL_TANKER",
    label: "Chemical/Oil Tanker",
    category: "tanker",
  },
  { value: "CRUDE_OIL_TANKER", label: "Crude Oil Tanker", category: "tanker" },
  { value: "FSO", label: "FSO", category: "tanker" },
  { value: "PRODUCT_TANKER", label: "Product Tanker", category: "tanker" },
  { value: "OIL_TANKER", label: "Oil Tanker", category: "tanker" },
  { value: "VLCC", label: "VLCC", category: "tanker" },
  { value: "ULCC", label: "ULCC", category: "tanker" },
  { value: "LPG_CARRIER", label: "LPG Carrier", category: "tanker" },
  { value: "LNG_CARRIER", label: "LNG Carrier", category: "tanker" },
  {
    value: "LPG_FULLY_PRESSURIZED",
    label: "LPG Fully Pressurized Gas Carrier",
    category: "tanker",
  },
  {
    value: "LPG_SEMI_PRESSURIZED",
    label: "LPG Semi Pressurized Gas Carrier",
    category: "tanker",
  },
  {
    value: "LPG_ETHYLENE",
    label: "LPG Ethylene Gas Carrier",
    category: "tanker",
  },
  {
    value: "LPG_SEMI_REFRIGERATED",
    label: "LPG Semi Refrigerated Carrier",
    category: "tanker",
  },
  {
    value: "LPG_FULLY_REFRIGERATED",
    label: "LPG Fully Refrigerated Carrier",
    category: "tanker",
  },

  { value: "CRUISE_SHIP", label: "Cruise Ship", category: "passenger" },
  { value: "FERRY", label: "Ferry", category: "passenger" },
  { value: "FLOATING_HOTEL", label: "Floating Hotel", category: "passenger" },
  {
    value: "PASSENGER_VESSEL",
    label: "Passenger Vessel",
    category: "passenger",
  },
  { value: "YACHT", label: "Yacht", category: "passenger" },

  { value: "ICEBREAKER", label: "Icebreaker", category: "other" },
  { value: "FISHING_VESSEL", label: "Fishing Vessel", category: "other" },
  { value: "HIGH_SPEED_CRAFT", label: "High Speed Craft", category: "other" },
  { value: "NAVY", label: "Navy", category: "other" },
  { value: "TRAINING_SHIP", label: "Training Ship", category: "other" },
  { value: "PILOT_BOAT", label: "Pilot Boat", category: "other" },
  {
    value: "SEMI_SUBMERSIBLE_VESSEL",
    label: "Semi-Submersible Vessel",
    category: "other",
  },
];
