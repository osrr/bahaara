import { useRef, useState } from "react";
import { Button } from "../ui/button";
import { Camera, Trash, ZoomIn, ZoomOut } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import Cropper from "react-easy-crop";
import { Slider } from "../ui/slider";
import { useAvatarUploadMutation } from "@/hooks/use_upload";
import { dispatchEscapeKey } from "@/lib/utils";
import { getFullAvatarLink } from "@/lib/supabase";

interface AvatarInputProps {
  onImageSaved: (key: string | null) => void;
  imageUrl?: string;
}

const AvatarInput = ({ onImageSaved, imageUrl }: AvatarInputProps) => {
  const { mutate: uploadAvatar, isPending } = useAvatarUploadMutation();
  const [preview, setPreview] = useState<string | null>(
    getFullAvatarLink(imageUrl!) as string | null,
  );

  const [open, setOpen] = useState(false);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState([1]);

  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);

  const dragConstraintRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const openInput = () => {
    inputRef.current?.click();
  };

  const getCroppedImg = async (imgSrc: string, pixelCrop: any) => {
    const image = new Image();
    image.src = imgSrc;

    await new Promise((resolve) => (image.onload = resolve));

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = pixelCrop.width;
    canvas.height = pixelCrop.height;

    ctx?.drawImage(
      image,
      pixelCrop.x,
      pixelCrop.y,
      pixelCrop.width,
      pixelCrop.height,
      0,
      0,
      pixelCrop.width,
      pixelCrop.height,
    );

    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        if (!blob) throw new Error("Canvas is empty");
        resolve(blob);
      }, "image/jpeg");
    });
  };

  const handleFilePreview = (file: File | null) => {
    if (!file) {
      return;
    }

    setPreview(URL.createObjectURL(file));
    setOpen(true);
  };

  const onCropComplete = async (_: any, pixels: any) => {
    setCroppedAreaPixels(pixels);
  };

  const handleSave = async () => {
    try {
      if (!preview || !croppedAreaPixels) return;

      const croppedBlob = await getCroppedImg(preview, croppedAreaPixels);

      const file = new File([croppedBlob as BlobPart], "avatar.jpg", {
        type: "image/jpeg",
      });

      uploadAvatar(file, {
        onSuccess: (key) => {
          console.log("uploaded cropped image key:", key);
          onImageSaved(key);
          dispatchEscapeKey();
        },
      });
    } catch (err) {
      console.log("Error cropping image:", err);
    }
  };

  const handleDelete = () => {
    setPreview(null);
    onImageSaved(null);
  };

  return (
    <>
      <div className="relative flex items-center justify-center">
        <div className="relative w-30 h-30 rounded-full bg-muted">
          {preview && (
            <>
              <img
                src={preview}
                className="rounded-full w-30 h-30 object-cover"
              />
              <button
                onClick={handleDelete}
                className="absolute p-1 rounded-full bg-destructive/10 border border-destructive/20 text-destructive top-0 right-1 cursor-pointer"
              >
                <Trash size={18} />
              </button>
            </>
          )}
        </div>
        <input
          ref={inputRef}
          id="file-input"
          type="file"
          className="hidden"
          onChange={(e) => handleFilePreview(e.target.files?.[0]!)}
        />
        <button
          onClick={openInput}
          className="absolute top-[50%] left-[50%] translate-y-[-50%] translate-x-[-50%] hover:bg-foreground/50 p-3 rounded-full text-foreground hover:text-secondary"
        >
          <Camera size={32} />
        </button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="min-w-fit ">
          <DialogHeader>
            <DialogTitle>Crop image</DialogTitle>
            <DialogDescription>
              Scale & Move image to fit the circle
            </DialogDescription>
          </DialogHeader>
          <div
            ref={dragConstraintRef}
            className="relative aspect-auto w-xl h-100 flex items-center justify-center bg-muted overflow-hidden z-9999"
          >
            <Cropper
              image={preview!}
              crop={crop}
              zoom={zoom[0]}
              aspect={1 / 1}
              onCropChange={setCrop}
              onCropComplete={onCropComplete}
              onZoomChange={(val) => setZoom([val])}
              classes={{
                containerClassName: "pointer-events-auto z-99999",
                mediaClassName: "pointer-events-auto z-99999",
                cropAreaClassName: "pointer-events-auto z-99999",
              }}
            />
            {/* <motion.img
              src={preview!}
              className={`aspect-auto w-full h-full object-fill z-99999`}
              style={{
                cursor: "grab",
                transform: `scale(${zoom[0] / 100})`,
                scale: zoom[0] / 100,
              }}
              width={"100%"}
              alt="preview"
              drag
              dragMomentum={false}
              dragElastic={false}
            /> */}
            {/* <div className="absolute inset-0 flex items-center justify-center">
              <div
                className={`aspect-square w-64 border-4 rounded-full border-primary z-999999 pointer-events-none`}
              ></div>
            </div> */}
          </div>
          <DialogFooter className="flex items-center gap-4">
            <div className="flex items-center gap-4 w-full">
              <ZoomOut />
              <Slider
                value={zoom}
                onValueChange={setZoom}
                min={1}
                max={3}
                step={0.1}
              />
              <ZoomIn />
            </div>
            <Button size={"lg"} onClick={handleSave} disabled={isPending}>
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AvatarInput;
