import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

import { useForm } from "react-hook-form";
import { Icon } from "../ui/icon";
import { TokenData } from ".";

const MintDialog = ({
  open,
  onOpenChange,
  token,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  token: TokenData;
}) => {
  type MintForm = {
    amountPerMint: string;
    mintFee: string;
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<MintForm>();

  const onSubmit = (data: MintForm) => {
    console.log(data);
  };


  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[90vw] sm:w-full max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl sm:text-2xl font-bold text-center">
            {token.name}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
          <div className="grid gap-3">
            <span className="text-sm sm:text-base font-medium">
              Amount Per Mint
            </span>
            <Input
              size="lg"
              tone="outline"
              placeholder="Enter the amount you want to mint"
              className="text-sm sm:text-base"
              {...register("amountPerMint", {
                required: "Amount per mint is required",
                valueAsNumber: true,
                min: {
                  value: 1,
                  message: "Amount per mint must be greater than 0",
                },
              })}
            ></Input>
            {errors.amountPerMint && (
              <span className="text-xs text-red-500">
                {errors.amountPerMint.message}
              </span>
            )}
          </div>
          <div className="grid gap-3">
            <span className="text-sm sm:text-base font-medium">Mint Fee</span>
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
            >


            </Input>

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
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <Icon variant="default" size="sm" alt="loading" />
            ) : (
              "Mint"
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default MintDialog;
