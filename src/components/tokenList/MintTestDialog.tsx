import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useForm } from "react-hook-form";
import { useMintToken } from "@/hooks/useMintToken";
import { toast } from "sonner";
import { useEffect, useState, useMemo } from "react";
import { getAddress, type Address, formatEther, parseEther } from "viem";

const MintTestDialog = ({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
  type MintTestForm = {
    tokenAddress: string;
    tokenAmount: string;
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<MintTestForm>({
  
  });

  const [contractAddress, setContractAddress] = useState<Address | undefined>(undefined);
  const tokenAddressInput = watch("tokenAddress");
  const tokenAmountInput = watch("tokenAmount");

  // check if token address is valid
  useEffect(() => {
    if (tokenAddressInput && tokenAddressInput.trim() !== "") {
      try {
        const addr = getAddress(tokenAddressInput.trim());
        setContractAddress(addr);
      } catch (err) {
        setContractAddress(undefined);
      }
    } else {
      setContractAddress(undefined);
    }
  }, [tokenAddressInput]);

  const {
    mint,
    mintFee,
    amountPerMint,
    maxSupply,
    totalSupply,
    calculateMintCount,
    calculateTotalFee,
    isPending,
    isConfirming,
    isSuccess,
    isLoadingFee,
    isLoadingAmount,
    error,
  } = useMintToken(contractAddress);

  // Calculate mint count and total fee
  // mint count = token amount / amount per mint
  const mintCount = useMemo(() => {
    if (!tokenAmountInput || !amountPerMint || amountPerMint === 0n) return 0;
    try {
      const amount = parseEther(tokenAmountInput);
      return calculateMintCount(amount);
    } catch {
      return 0;
    }
  }, [tokenAmountInput, amountPerMint, calculateMintCount]);

  // total fee = mint fee * mint count
  const totalFee = useMemo(() => {
    return calculateTotalFee(mintCount);
  }, [mintCount, calculateTotalFee]);

  // toast success
  useEffect(() => {
    if (isSuccess) {
      toast.success("Mint success");
      onOpenChange(false);
    }
  }, [isSuccess, onOpenChange]);

  // toast error
  useEffect(() => {
    if (error) {
      toast.error(`Error: ${error.message || "An error occurred while minting"}`);
    }
  }, [error]);

  // mint 
  // mint times = mint count to mint
  const handleMint = async () => {
    if (!contractAddress) {
      toast.error("Invalid token address");
      return;
    }

    if (mintCount <= 0) {
      toast.error("Token amount must be greater than 0");
      return;
    }

    try {
      for (let i = 0; i < mintCount; i++) {
        await mint();
        if (i < mintCount - 1) {
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      }

      toast.success(`Minted ${mintCount} times successfully!`);
    } catch (err: any) {
      console.error("Mint error:", err);
      toast.error(`Error while minting: ${err.message || "An error occurred"}`);
    }
  };

  const onSubmit = () => {
    handleMint();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[90vw] sm:w-full max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl sm:text-2xl font-bold text-center">
            Test Mint Token
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
          <div className="grid gap-3">
            <span className="text-sm sm:text-base font-medium">
              Token Address
            </span>
            <Input
              size="lg"
              tone="outline"
              placeholder="0x..."
              className="text-sm sm:text-base font-mono"
              {...register("tokenAddress", {
                required: "Token address is required",
                validate: (value) => {
                  try {
                    getAddress(value.trim());
                    return true;
                  } catch {
                    return "Invalid token address";
                  }
                },
              })}
            />
            {errors.tokenAddress && (
              <span className="text-xs text-red-500">
                {errors.tokenAddress.message}
              </span>
            )}
          </div>

          {contractAddress && (
            <>
              {isLoadingFee || isLoadingAmount ? (
                <div className="text-sm text-gray-500">Loading...</div>
              ) : (
                <>
                  <div className="p-3 bg-gray-50 rounded-md space-y-1">
                    <div className="text-xs text-gray-600">
                      <span className="font-medium">Amount per mint:</span>{" "}
                      {amountPerMint > 0n ? formatEther(amountPerMint) : "0"} tokens
                    </div>
                    <div className="text-xs text-gray-600">
                      <span className="font-medium">Mint fee:</span>{" "}
                      {mintFee > 0n ? formatEther(mintFee) : "0"} ETH
                    </div>
                    {maxSupply > 0n && (
                      <div className="text-xs text-gray-600">
                        <span className="font-medium">Max supply:</span>{" "}
                        {formatEther(maxSupply)} tokens
                      </div>
                    )}
                    {totalSupply > 0n && (
                      <div className="text-xs text-gray-600">
                        <span className="font-medium">Total supply:</span>{" "}
                        {formatEther(totalSupply)} tokens
                      </div>
                    )}
                  </div>
                  
                </>
              )}
            </>
          )}

          <div className="grid gap-3">
            <span className="text-sm sm:text-base font-medium">
              Amount of tokens to mint
            </span>
            <Input
              size="lg"
              tone="outline"
              placeholder="Enter the amount of tokens you want to mint"
              type="number"
              step="any"
              className="text-sm sm:text-base"
              {...register("tokenAmount", {
                required: "Token amount is required",

                min: {
                  value: 0.000001,
                  message: "Token amount must be greater than 0",
                },
              })}
            />
            {errors.tokenAmount && (
              <span className="text-xs text-red-500">
                {errors.tokenAmount.message}
              </span>
            )}
            {tokenAmountInput && mintCount > 0 && (
              <div className="text-xs text-gray-500">
                Will mint <span className="font-medium">{mintCount}</span> times
                {amountPerMint > 0n && (
                  <> (each time {formatEther(amountPerMint)} tokens)</>
                )}
              </div>
            )}
          </div>


          {totalFee > 0n && (
            <div className="p-3 bg-blue-50 rounded-md">
              <div className="text-sm  ">
                Total fee to pay: {formatEther(totalFee)} ETH
              </div>
              {mintCount > 1 && (
                <div className="text-xs text-blue-700 mt-1">
                  ({mintCount} times × {formatEther(mintFee || 0n)} ETH)
                </div>
              )}
            </div>
          )}

          <Button
            variant="default"
            size="lg"
            radius="icon"
            className="text-sm sm:text-base"
            type="submit"
            disabled={
              isSubmitting ||
              isPending ||
              isConfirming ||
              isSuccess ||
              !contractAddress ||
              mintCount <= 0 ||
              isLoadingFee ||
              isLoadingAmount
            }
          >
            {isSubmitting || isPending || isConfirming ? (
              "Processing..."
            ) : isSuccess ? (
              "Success!"
            ) : (
              `Mint ${mintCount > 0 ? `(${mintCount} times)` : ""}`
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default MintTestDialog;
