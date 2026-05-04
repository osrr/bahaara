import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import { FaPen, FaTrash } from "react-icons/fa6";

interface EditExpModalContentProps {
  experienceId: string;
  deleteExperience: (id: string) => void;
}

const EditExpModalContent = ({
  experienceId,
  deleteExperience,
}: EditExpModalContentProps) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <th>
        <DropdownMenu>
          <DropdownMenuTrigger>
            <BsThreeDots size={18} />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-52">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => setOpen(true)}>
                <FaPen />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => deleteExperience(experienceId)}
                className="text-red-500"
              >
                <FaTrash />
                Delete
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </th>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit experience</DialogTitle>
            <DialogDescription>Edit experience values</DialogDescription>
          </DialogHeader>
          <form>
            <Input />
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default EditExpModalContent;
