import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { useSignedUrl } from "@/hooks/use_upload";

interface DocumentViewerProps {
  url: string;
}

const DocumentViewer = ({ url }: DocumentViewerProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const { data: signedUrl, isLoading } = useSignedUrl(isOpen ? url : null);

  const isPdf = url.toLocaleLowerCase().endsWith(".pdf");

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant={"outline"}
          size={"sm"}
          className="text-xs"
          disabled={url === null}
        >
          View Document
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Document</DialogTitle>
          <DialogDescription>document view</DialogDescription>
        </DialogHeader>
        {isLoading ? (
          <p>Loading preview...</p>
        ) : signedUrl ? (
          isPdf ? (
            <iframe
              src={`${signedUrl}#toolbar=0`}
              className="w-full h-[70vh] rounded-md"
            />
          ) : (
            <img
              src={signedUrl}
              alt="document view"
              className="w-full h-[70vh] rounded-md object-contain"
            />
          )
        ) : (
          <p>Failed to load document.</p>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default DocumentViewer;
