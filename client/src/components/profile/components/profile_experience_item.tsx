import type { Experience } from "../../../types";
import {
  formatDate,
  getEngineTypeLabel,
  getFullMonthsBetween,
  getPositionLabel,
  getVesselTypeLabel,
} from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Trash } from "lucide-react";
import { useDeleteExperience } from "@/hooks/profile/use_profile_experiences";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";

interface ProfileExperienceItemProps {
  experience: Experience;
  isOwner: boolean;
}

const ProfileExperienceItem = ({
  experience: exp,
  isOwner,
}: ProfileExperienceItemProps) => {
  const { mutate: deleteExperience, isPending } = useDeleteExperience(
    exp.id,
    exp.profileId,
  );

  return (
    <Accordion
      type="single"
      collapsible
      className="border border-border rounded-xl overflow-hidden"
    >
      <AccordionItem value="item-1" className="border-0">
        <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/30 [&>svg]:shrink-0">
          <div className="flex items-center gap-2 flex-wrap text-sm text-left">
            <span className="font-medium">{getPositionLabel(exp.jobRole)}</span>
            <span className="text-border">·</span>
            <span className="text-muted-foreground">{exp.company}</span>
            <span className="text-border">·</span>
            {exp.endDate ? (
              <span className="text-xs text-muted-foreground">
                {getFullMonthsBetween(exp.startDate, exp.endDate)} months
              </span>
            ) : (
              <span className="text-xs text-green-600">Ongoing</span>
            )}
          </div>
        </AccordionTrigger>
        <AccordionContent className="px-4 pb-4 border-t border-border">
          <div className="space-y-4 pt-3">
            {/* Service row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "Company", value: exp.company },
                { label: "Rank", value: getPositionLabel(exp.jobRole) },
                { label: "Start date", value: formatDate(exp.startDate) },
                {
                  label: "End date",
                  value: exp.endDate ? formatDate(exp.endDate) : "Present",
                },
              ].map(({ label, value }) => (
                <div key={label} className="bg-muted/80 rounded-lg p-2.5">
                  <p className="text-xs text-muted-foreground mb-0.5">
                    {label}
                  </p>
                  <p className="text-sm font-medium">{value}</p>
                </div>
              ))}
            </div>

            {/* Vessel row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { label: "Vessel name", value: exp.ship?.name ?? "—" },
                {
                  label: "Vessel type",
                  value: getVesselTypeLabel(exp.ship?.type) ?? "—",
                },
                {
                  label: "Tonnage",
                  value: exp.ship?.tonnage ? `${exp.ship?.tonnage} GT` : "—",
                },
                {
                  label: "Engine type",
                  value: getEngineTypeLabel(exp.ship?.e_type) ?? "—",
                },
                {
                  label: "Engine power",
                  value: exp.ship?.e_pow ? `${exp.ship.e_pow} kW` : "—",
                },
                { label: "Build year", value: exp.ship?.year ?? "—" },
              ].map(({ label, value }) => (
                <div key={label} className="bg-muted/80 rounded-lg p-2.5">
                  <p className="text-xs text-muted-foreground mb-0.5">
                    {label}
                  </p>
                  <p className="text-sm font-medium">{value}</p>
                </div>
              ))}
            </div>

            {exp.description && (
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Notes
                </p>
                <p className="text-sm text-foreground leading-relaxed">
                  {exp.description}
                </p>
              </div>
            )}

            {isOwner && (
              <div className="flex justify-end">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    deleteExperience(
                      {},
                      {
                        onSuccess: () => toast.success("Deleted experience"),
                        onError: () =>
                          toast.error("Failed to delete experience"),
                      },
                    )
                  }
                  disabled={isPending}
                  className="text-xs text-destructive hover:text-destructive gap-1"
                >
                  <Trash className="w-3.5 h-3.5" />
                  Delete
                </Button>
              </div>
            )}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default ProfileExperienceItem;

// return (
//   <Accordion
//     type="single"
//     collapsible
//     defaultValue="item-1"
//     className="border border-text/20 rounded-md px-4"
//   >
//     <AccordionItem value="item-1" className="">
//       <AccordionTrigger className="items-center">
//         <div className="flex items-center gap-2">
//           <h1 className="min-w-fit">{exp.jobRole}</h1>
//           <Separator className="max-w-2 bg-text/20" />
//           <h1 className="min-w-fit">{exp.company}</h1>
//           <Separator className="max-w-2 bg-text/20" />
//           <h1 className="min-w-fit">2025</h1>
//           <Separator orientation="vertical" className="h-5 bg-text/20" />
//           {exp.endDate ? (
//             <p className="text-text/80 text-xs min-w-fit">
//               <span className="mr-1">Service period</span>
//               {(() => {
//                 const months = getFullMonthsBetween(
//                   exp.startDate,
//                   exp.endDate,
//                 );
//                 return (
//                   <>
//                     {months}
//                     <span className="text-xs ml-1 text-text/80">
//                       {months === 1 ? "month" : "months"}
//                     </span>
//                   </>
//                 );
//               })()}
//             </p>
//           ) : (
//             "On going"
//           )}
//         </div>
//       </AccordionTrigger>
//       <AccordionContent className="border-t py-2 min-h-fit">
//         <table className="w-full text-sm text-left text-text">
//           <thead className="text-text/60">
//             <tr>
//               <th className="text-xs">Company</th>
//               <th className="text-xs">Rank</th>
//               <th className="text-xs">Start date</th>
//               <th className="text-xs">End date</th>
//               {profile_userId === userId && (
//                 <th>
//                   <DropdownMenu>
//                     <DropdownMenuTrigger>
//                       <Ellipsis size={16} />
//                     </DropdownMenuTrigger>
//                     <DropdownMenuContent align="end" className="min-w-52">
//                       <DropdownMenuGroup>
//                         <DropdownMenuLabel>Actions</DropdownMenuLabel>
//                         <DropdownMenuItem
//                           onClick={handleDelete}
//                           variant="destructive"
//                           disabled={isPending}
//                         >
//                           <Trash />
//                           Delete
//                         </DropdownMenuItem>
//                       </DropdownMenuGroup>
//                     </DropdownMenuContent>
//                   </DropdownMenu>
//                 </th>
//               )}
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <th>{exp.company}</th>
//               <td>{exp.jobRole}</td>
//               <td>{formatDate(exp.startDate)}</td>
//               <td>{exp.endDate ? formatDate(exp.endDate) : "-"}</td>
//             </tr>
//           </tbody>
//         </table>
//         <Separator className="my-4" />
//         <table className="w-full text-sm text-left text-text">
//           <thead className="text-text/80">
//             <tr>
//               <th className="text-xs">Vessel's name</th>
//               <th className="text-xs">Vessel's type</th>
//               <th className="text-xs">Vessel's year</th>
//               <th className="text-xs">Tonnage </th>
//               <th className="text-xs">Engine Type</th>
//               <th className="text-xs">Engine Power</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <th className="">Al Rekayyat</th>
//               <td className="">LNGC</td>
//               <td>2025</td>
//               <td>136168 GT</td>
//               <td className="flex flex-col">
//                 MAN-B&W
//                 <span>
//                   <span className="text-xs mr-1">2x</span>
//                   6S70
//                   <span className="font-semibold ml-1 text-xs">ME-C</span>
//                 </span>
//               </td>
//               <td>
//                 {/* <span className="text-xs mr-1">2x</span> */}
//                 17310
//                 <span className="font-semibold ml-1 text-xs">KW</span>
//               </td>
//             </tr>
//           </tbody>
//         </table>
//         <Separator className="my-4" />
//         {exp.description && (
//           <div className="flex flex-col items-start mt-4">
//             <h1 className="text-text/80 font-semibold text-sm">
//               More about this job
//             </h1>
//             <p className="text-text">{exp.description}</p>
//           </div>
//         )}
//       </AccordionContent>
//     </AccordionItem>
//   </Accordion>
