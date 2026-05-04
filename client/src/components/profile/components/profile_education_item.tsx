import { BsThreeDots } from "react-icons/bs";
import type { Education, Profile } from "../../../types";
import Input from "../../inputs/input";
import { FaPen, FaTrash } from "react-icons/fa6";
import { formatDate } from "../../../lib/utils";
import { useState } from "react";
import { useDeleteEducation } from "@/hooks/profile/use_profile_education";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Ellipsis, Scroll, Trash, University } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";

interface ProfileEducationItemProps {
  education: Education;
  isOwner: boolean;
}

const ProfileEducationItem = ({
  education: ed,
  isOwner,
}: ProfileEducationItemProps) => {
  const { mutate: deleteEducation, isPending } = useDeleteEducation(
    ed.id,
    ed.profileId,
  );
  const [open, setOpen] = useState(false);

  const handleDelete = () => {
    deleteEducation(
      {},
      {
        onSuccess: () => {
          toast.success("Deleted education");
        },

        onError: () => {
          toast.error("Failed to delete education");
        },
      },
    );
  };

  return (
    <Accordion
      type="single"
      collapsible
      className="border border-border rounded-xl overflow-hidden"
    >
      <AccordionItem value="item-1" className="border-0">
        <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/30 [&>svg]:shrink-0">
          <div className="flex items-center gap-2 flex-wrap text-sm text-left">
            <span className="font-medium">{ed.institution}</span>
            <span className="text-border">·</span>
            <span className="text-muted-foreground">{ed.degree}</span>
          </div>
        </AccordionTrigger>
        <AccordionContent className="px-4 pb-4 border-t border-border min-h-fit">
          <div className="space-y-4 pt-3">
            {/* Service row */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Institution", value: ed.institution },
                { label: "Degree", value: ed.degree },
                {
                  label: "Start date",
                  value: ed.startDate && formatDate(ed.startDate),
                },
                {
                  label: "End date",
                  value: ed.endDate && formatDate(ed.endDate),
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

            {isOwner && (
              <div className="flex justify-end">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleDelete}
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
    // <Accordion>
    //   <Accordion.Header>{ed.institution}</Accordion.Header>
    //   <Accordion.Content>
    //     <table className="w-full text-sm text-left text-text">
    //       <thead className="text-text/60">
    //         <tr>
    //           <th>Institution</th>
    //           <th>Degree</th>
    //           <th>Start date</th>
    //           <th>End date</th>
    //           {profile_userId === userId && (
    //             <th>
    //               {/* <Dropdown align="right">
    //                 <Dropdown.Toggle>
    //                   <BsThreeDots size={18} />
    //                 </Dropdown.Toggle>
    //                 <Dropdown.Menu>
    //                   <Dropdown.Header>Actions</Dropdown.Header>
    //                   <Dropdown.Separator />
    //                   <Dropdown.Body>
    //                     <Dropdown.Action icon={FaPen} as={"div"}>
    //                       <Modal open={open} onClose={() => setOpen(false)}>
    //                         <Modal.Toggle>Edit</Modal.Toggle>
    //                         <Modal.Content>
    //                           <Modal.Header>Edit Education</Modal.Header>
    //                           <Modal.Body>
    //                             <form>
    //                               <Input />
    //                             </form>
    //                           </Modal.Body>
    //                           <Modal.Action>Save</Modal.Action>
    //                         </Modal.Content>
    //                       </Modal>
    //                     </Dropdown.Action>
    //                     <Dropdown.Action
    //                       icon={FaTrash}
    //                       className="text-red-500"
    //                       iconClassName="text-red-500"
    //                       onClick={() => removeEducation(ed.id)}
    //                     >
    //                       Delete
    //                     </Dropdown.Action>
    //                   </Dropdown.Body>
    //                 </Dropdown.Menu>
    //               </Dropdown> */}
    //             </th>
    //           )}
    //         </tr>
    //       </thead>
    //       <tbody>
    //         <tr>
    //           <th>{ed.institution}</th>
    //           <td>{ed.degree}</td>
    //           <td>{ed.startDate ? formatDate(ed.startDate) : "-"}</td>
    //           <td>{ed.endDate ? formatDate(ed.endDate) : "-"}</td>
    //         </tr>
    //       </tbody>
    //     </table>
    //   </Accordion.Content>
    // </Accordion>
  );
};

export default ProfileEducationItem;
