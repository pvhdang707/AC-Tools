import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { NftListItem } from "./dataTable";
import { useState, useRef } from "react";
import { Icon } from "../ui/icon";
import { useForm } from "react-hook-form";
const NftMintDialog = ({
  open,
  onOpenChange,
  nft,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  nft: NftListItem;
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  type NftMintForm = {
    file: FileList;
    mintFee: string;
  };

  

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<NftMintForm>();

  const { ref: fileRef, ...fileRegister } = register("file", {
    required: "File is required",
    validate: {
      fileType: (files) => {
        const file = files?.[0];
        if (!file) return "File is required";
        const allowedTypes = ["text/csv"];
        return allowedTypes.includes(file.type)
          ? true
          : "Only CSV files";
      },
    },
  });

  const onSubmit = (data: NftMintForm) => {
    console.log(data);
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[90vw] sm:w-full max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl sm:text-2xl font-bold text-center">
            {nft.nft.name}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
          <div className="grid gap-3">
            <div
              className={`relative w-full border-2 border-dashed rounded-lg transition-colors ${
                isDragging
                  ? "border-[#00aead] bg-[#00aead]/5"
                  : "border-gray-300 bg-white"
              }`}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => {
                setIsDragging(false);
              }}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                const files = e.dataTransfer.files;
                if (files.length > 0 && fileInputRef.current) {
                  fileInputRef.current.files = files;
                }
              }}
              onClick={() => fileInputRef.current?.click()}
            >
              <Input
                type="file"
                id="csv-upload"
                accept=".csv"
                className="hidden"
                aria-label="Upload CSV"
                title="Upload CSV"
                {...fileRegister}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  const files = e.target.files;
                  if (files && files.length > 0) {
                    fileRef(files as FileList);
                  }
                }}
              />
              <div className="flex flex-col items-center justify-center py-4 sm:py-8 px-2 sm:px-4 cursor-pointer">
                <Icon variant="upload" size="sm" alt="upload" />

                <p className="text-xs sm:text-sm font-semibold text-gray-700 mb-1">
                  Drag and drop here to upload
                </p>
                <p className="text-xs sm:text-sm text-gray-400">.csv</p>
              </div>
            </div>
          </div>
          <div className="grid gap-3">
            <span className="text-sm sm:text-base font-medium">
              {errors.file && (
                <span className="text-xs text-red-500">* </span>
              )}
              Mint Fee
            </span>
            <Input
              size="lg"
              tone="outline"
              placeholder="Enter the fee you want to pay"
              className="text-sm sm:text-base"
              {...register("mintFee", {
                required: "Mint fee is required",
                valueAsNumber: true,
                min: {
                  value: 0,
                  message: "Mint fee must be greater than 0",
                },
              })}
            ></Input>
            {errors.mintFee && (
              <span className="text-xs text-red-500">
                {errors.mintFee.message}
              </span>
            )}
          </div>
          <Button
            variant="default"
            size="lg"
            radius="icon"
            className="text-sm sm:text-base"
            type="submit"
            disabled={isSubmitting}
          >
            Mint
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default NftMintDialog;
