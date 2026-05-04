import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUploadMutation } from "@/hooks/use_upload";
import { api } from "@/lib/api";
import { Download, Loader2 } from "lucide-react";
import { useState } from "react";

const TestPage = () => {
  const [fileKey, setFileKey] = useState<string | null>(null);
  const { mutate: upload, isPending } = useUploadMutation();

  // const { data: viewUrl } = useFileUrl(fileKey);

  const handleDownload = async () => {
    if (!fileKey) return;

    const { url } = await api.get<{ url: string }>(
      `/storage/signed-url?key=${fileKey}&download=true`,
    );

    const link = document.createElement("a");
    link.href = url;
    link.download = "";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    upload(file, {
      onSuccess: (key) => {
        setFileKey(key);
        console.log("Uploaded key saved to state:", key);
      },
      onError: (error) => {
        console.log("Upload failed", error);
      },
    });
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center">
      <h1>test page</h1>
      <form>
        <Input
          type="file"
          onChange={handleFileChange}
          disabled={isPending}
          className="cursor-pointer"
        />

        {/* {isPending ? (
          <Loader2 className="animate-spin" />
        ) : viewUrl ? (
          <img
            src={viewUrl}
            alt="Preview"
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-xs text-muted-foreground text-center px-2">
            No Image Uploaded
          </span>
        )} */}

        {fileKey && !isPending && (
          <div className="flex gap-4">
            <Button variant="outline" onClick={handleDownload}>
              <Download className="mr-2 h-4 w-4" /> Download File
            </Button>

            <Button variant="destructive" onClick={() => setFileKey(null)}>
              Remove
            </Button>
          </div>
        )}
      </form>
    </div>
  );
};

export default TestPage;
