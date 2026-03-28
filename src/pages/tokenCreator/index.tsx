import {
  FieldGroup,
  FieldSet,
  FieldLegend,
  FieldDescription,
  Field,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Switch } from "@/components/ui/switch";
import { useState, useRef } from "react";
import { useForm, Controller } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { createToken } from "@/services/tokenService";
import { Spinner } from "@/components/ui/spinner";
import { useWriteContract } from "wagmi";
import { TokenFactoryABI } from "@/config/token";
import { Address } from "viem";
import { useWaitForTransactionReceipt } from "wagmi";

export type TokenCreatorForm = {
  name: string;
  symbol: string;
  decimal: string;
  supply: string;
  amountPerMint: string;
  mintFee: string;
  image: File | null;
  description: string;
  websiteUrl: string;
  telegramUrl: string;
  discordUrl: string;
  twitterUrl: string;
  txHash: string;
};
const TokenCreator = () => {
  const [socialLinks, setSocialLinks] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  //
  const {
    writeContract,
    writeContractAsync,
    data: hash,
    isPending,
    error,
  } = useWriteContract();

  const createTokenContract = async (data: TokenCreatorForm) => {
    try {
      const txHash = await writeContractAsync({
        address: import.meta.env.TOKEN_FACTORY_ADDRESS as Address,
        abi: TokenFactoryABI,
        functionName: "createStandardToken",
        args: [
          data.name,
          data.symbol,
          BigInt(data.supply),
          BigInt(data.supply), // maxSupply
          BigInt(data.amountPerMint),
          BigInt(0), // mintFee- 0
        ],
        gas: BigInt(15_000_000), 
      });
      return txHash;
    } catch (error) {
      console.error("Token creation error:", error);
      toast({
        variant: "destructive",
        title: "Token creation failed",
        description: (error as Error).message,
      });
      return null;
    }
  };

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<TokenCreatorForm>();

  const handleCreateToken = async (formData: FormData) => {
    try {
      setIsLoading(true);
      const response = await createToken(formData);
      if (response) {
        toast({
          variant: "success",
          title: "Token created successfully",
          description: "You can now view your token in the token list",
        });
      }
    } catch (error) {
      console.error("Token creation error:", error);
      toast({
        variant: "destructive",
        title: "Token creation failed",
        description: (error as Error).message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (data: TokenCreatorForm) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("symbol", data.symbol);
    formData.append("decimals", data.decimal);
    formData.append("supply", data.supply);
    formData.append("amountPerMint", data.amountPerMint);
    formData.append("image", data.image as unknown as Blob);
    formData.append("description", data.description);
    formData.append("mintFee", '0');

    try {
      const txHash = await createTokenContract(data);
      if (!txHash) return;

      formData.append("txHash", txHash as string);
      await handleCreateToken(formData);

      reset();
    } catch (error) {
      console.error("Token creation error:", error);
    }
  };

  return isLoading ? (
    <div className="flex min-h-[100px] items-center justify-center gap-2">
      <Spinner />
      Loading...
    </div>
  ) : (
    <div className="w-full sm:w-4/5 flex flex-col items-center justify-center bg-white my-4 sm:my-6 md:my-10">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full sm:w-4/5 flex flex-col items-center justify-center space-y-4 sm:space-y-5 md:space-y-6 py-4 sm:py-6 md:py-10 px-2 sm:px-4"
      >
        <FieldGroup>
          <FieldSet>
            <FieldLegend className="font-bold text-center text-lg sm:text-xl md:text-2xl">
              Token Creator
            </FieldLegend>
            <FieldDescription className="text-center text-sm sm:text-base">
              Easily Create your own Token in just 7+1 steps without Coding.{" "}
            </FieldDescription>
            <FieldGroup className="flex flex-col sm:flex-row items-center justify-center">
              <Field>
                <FieldLabel htmlFor="" className="text-sm sm:text-base">
                  {errors.name && (
                    <span className="text-xs text-red-500">* </span>
                  )}{" "}
                  Name
                </FieldLabel>
                <Input
                  placeholder="Ex: Zoken"
                  className="text-sm sm:text-base"
                  {...register("name", {
                    required: "Name is required",
                    maxLength: {
                      value: 32,
                      message: "Name must be less than 32 characters",
                    },
                    pattern: {
                      value: /^[a-zA-Z0-9 ]+$/,
                      message: "Only letters and numbers",
                    },
                    setValueAs: (value) => value.trim(),
                  })}
                />
                {errors.name ? (
                  <span className="text-xs text-red-500">
                    {errors.name.message}
                  </span>
                ) : (
                  <FieldDescription>
                    Max 32 characters in your name
                  </FieldDescription>
                )}
              </Field>
              <Field>
                <FieldLabel
                  htmlFor="checkout-7j9-card-number-uw1"
                  className="text-sm sm:text-base"
                >
                  {errors.symbol && (
                    <span className="text-xs text-red-500">* </span>
                  )}
                  Symbol
                </FieldLabel>
                <Input
                  placeholder="Ex: ZK"
                  className="text-sm sm:text-base"
                  {...register("symbol", {
                    required: "Symbol is required",
                    maxLength: {
                      value: 8,
                      message: "Symbol must be less than 8 characters",
                    },
                    pattern: {
                      value: /^[a-zA-Z0-9 ]+$/,
                      message: "Only letters and numbers",
                    },
                    setValueAs: (value) => value.trim().toUpperCase(),
                  })}
                />
                {errors.symbol ? (
                  <span className="text-xs text-red-500">
                    {errors.symbol.message}
                  </span>
                ) : (
                  <FieldDescription>
                    Max 8 characters in your symbol
                  </FieldDescription>
                )}
              </Field>
            </FieldGroup>

            <FieldGroup className="flex flex-col sm:flex-row items-center justify-center">
              <Field>
                <FieldLabel
                  htmlFor="checkout-7j9-card-name-43j"
                  className="text-sm sm:text-base"
                >
                  {errors.decimal && (
                    <span className="text-xs text-red-500">* </span>
                  )}
                  Decimal
                </FieldLabel>
                <Input
                  placeholder="6"
                  className="text-sm sm:text-base"
                  {...register("decimal", {
                    required: "Decimal is required",
                    maxLength: {
                      value: 8,
                      message: "Decimal must be less than 8 characters",
                    },
                    pattern: {
                      value: /^[0-9]+$/,
                      message: "Only numbers",
                    },
                  })}
                />
                <FieldDescription>Most token use 6 decimals</FieldDescription>
              </Field>
              <Field>
                <FieldLabel
                  htmlFor="checkout-7j9-card-number-uw1"
                  className="text-sm sm:text-base"
                >
                  {errors.supply && (
                    <span className="text-xs text-red-500">* </span>
                  )}
                  Supply
                </FieldLabel>
                <Input
                  placeholder="1"
                  className="text-sm sm:text-base"
                  {...register("supply", {
                    required: "Supply is required",
                    valueAsNumber: true,
                    min: {
                      value: 1,
                      message: "Supply must be greater than 0",
                    },
                  })}
                />
                {errors.supply ? (
                  <span className="text-xs text-red-500">
                    {errors.supply.message}
                  </span>
                ) : (
                  <FieldDescription>Most token use 10B </FieldDescription>
                )}
              </Field>
            </FieldGroup>

            <Field>
              <FieldLabel
                htmlFor="checkout-7j9-card-number-uw1"
                className="text-sm sm:text-base"
              >
                {errors.amountPerMint && (
                  <span className="text-xs text-red-500">* </span>
                )}
                Amount per mint
              </FieldLabel>
              <Input
                placeholder="6"
                className="text-sm sm:text-base"
                {...register("amountPerMint", {
                  required: "Amount per mint is required",
                  valueAsNumber: true,
                  min: {
                    value: 1,
                    message: "Amount per mint must be greater than 0",
                  },
                })}
              />
              {errors.amountPerMint ? (
                <span className="text-xs text-red-500">
                  {errors.amountPerMint.message}
                </span>
              ) : (
                <FieldDescription>
                  Amount per mint must be greater than 0
                </FieldDescription>
              )}
            </Field>

            <FieldGroup className="flex flex-col sm:flex-row items-center justify-center">
              <Field>
                <FieldLabel
                  htmlFor="image-upload"
                  className="text-sm sm:text-base  "
                >
                  {errors.image && (
                    <span className="text-xs text-red-500">* </span>
                  )}
                  Image
                </FieldLabel>

                <div className="relative w-full border-2 border-dashed rounded-lg transition-colors border-gray-300 bg-white">
                  <Controller
                    name="image"
                    control={control}
                    defaultValue={null}
                    rules={{
                      required: "Image is required",
                      validate: (file) => {
                        if (!file) return "Image is required";
                        const allowedTypes = [
                          "image/png",
                          "image/jpeg",
                          "image/jpg",
                        ];
                        return allowedTypes.includes(file.type)
                          ? true
                          : "Only PNG, JPG, or JPEG";
                      },
                    }}
                    render={({ field }) => (
                      <div>
                        <Input
                          ref={fileInputRef}
                          type="file"
                          id="image-upload"
                          accept="image/png,image/jpeg,image/jpg"
                          className="hidden"
                          aria-label="Upload image"
                          title="Upload image"
                          onChange={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            const file = e.target.files?.[0] ?? null;
                            if (file) {
                              field.onChange(file);
                              setValue("image", file);
                            }
                          }}
                        />

                        <div
                          className="flex flex-col items-center justify-center py-8 px-4 cursor-pointer"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          {!field.value && (
                            <>
                              <Icon variant="upload" size="lg" alt="upload" />
                              <p className="text-sm font-semibold text-gray-700 mb-1">
                                Click here to upload
                              </p>
                              <p className="text-xs text-gray-400">
                                png, .jpg, 1000x1000px
                              </p>
                            </>
                          )}

                          {field.value && (
                            <div className="flex flex-col items-center space-y-2">
                              <img
                                alt="uploaded image"
                                src={URL.createObjectURL(field.value)}
                                className="w-32 h-32 object-cover rounded"
                              />
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => fileInputRef.current?.click()}
                              >
                                Choose another image
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  />
                </div>
                {errors.image && (
                  <span className="text-xs text-red-500">
                    {errors.image.message as string}
                  </span>
                )}
              </Field>
              <Field>
                <FieldLabel
                  htmlFor="checkout-7j9-card-number-uw1"
                  className="text-sm sm:text-base"
                >
                  {errors.description && (
                    <span className="text-xs text-red-500">* </span>
                  )}
                  Description
                </FieldLabel>
                <Textarea
                  placeholder="Ex: First community token on Zoken..."
                  className="resize-none"
                  rows={6}
                  {...register("description", {
                    required: "Description is required",
                    maxLength: {
                      value: 150,
                      message: "Description must be less than 150 characters",
                    },
                    setValueAs: (value) => value.trim(),
                  })}
                />
                {errors.description && (
                  <span className="text-xs text-red-500">
                    {errors.description.message as string}
                  </span>
                )}
              </Field>
            </FieldGroup>
          </FieldSet>
          <FieldSeparator />
          <FieldSet className="flex flex-col sm:flex-row items-center justify-between">
            <div>
              <FieldLegend className="text-lg sm:text-xl md:text-2xl">
                Add Social Links & Tags
              </FieldLegend>
              <FieldDescription className="text-sm sm:text-base">
                Max 32 characters in your name
              </FieldDescription>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="social-links-switch"
                checked={socialLinks}
                onCheckedChange={setSocialLinks}
              />
            </div>
          </FieldSet>
          {socialLinks && (
            <FieldSet>
              <FieldGroup className="flex flex-col sm:flex-row items-center gap-2">
                <Field>
                  <FieldLabel
                    htmlFor="website-input"
                    className="text-sm sm:text-base"
                  >
                    Website:
                  </FieldLabel>
                  <Input
                    id="website-input"
                    leftIcon={<Icon variant="web" size="sm" alt="web" />}
                    placeholder="https://"
                    className="text-sm sm:text-base"
                    {...register("websiteUrl", {
                      pattern: {
                        value:
                          /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/,
                        message: "Invalid website URL",
                      },
                      setValueAs: (value) => value.trim(),
                    })}
                  />
                </Field>
              </FieldGroup>
              <FieldGroup className="flex flex-col sm:flex-row items-center gap-2">
                <Field>
                  <FieldLabel
                    htmlFor="telegram-input"
                    className="text-sm sm:text-base"
                  >
                    Telegram:
                  </FieldLabel>
                  <Input
                    id="telegram-input"
                    leftIcon={
                      <Icon variant="telegram" size="sm" alt="telegram" />
                    }
                    placeholder="https://t.me/"
                    {...register("telegramUrl", {
                      pattern: {
                        value:
                          /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/,
                        message: "Invalid telegram URL",
                      },
                      setValueAs: (value) => value.trim(),
                    })}
                  />
                </Field>
              </FieldGroup>
              <FieldGroup className="flex flex-col sm:flex-row items-center gap-2">
                <Field>
                  <FieldLabel
                    htmlFor="discord-input"
                    className="text-sm sm:text-base"
                  >
                    Discord:
                  </FieldLabel>
                  <Input
                    id="discord-input"
                    leftIcon={
                      <Icon variant="discord" size="sm" alt="discord" />
                    }
                    placeholder="https://discord.com/"
                    {...register("discordUrl", {
                      pattern: {
                        value:
                          /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/,
                        message: "Invalid discord URL",
                      },
                      setValueAs: (value) => value.trim(),
                    })}
                  />
                </Field>
              </FieldGroup>
              <FieldGroup className="flex flex-col sm:flex-row items-center gap-2">
                <Field>
                  <FieldLabel
                    htmlFor="twitter-input"
                    className="text-sm sm:text-base"
                  >
                    X:
                  </FieldLabel>
                  <Input
                    id="x-input"
                    leftIcon={<Icon variant="x" size="sm" alt="x" />}
                    placeholder="https://x.com/"
                    {...register("twitterUrl", {
                      pattern: {
                        value:
                          /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/,
                        message: "Invalid x URL",
                      },
                      setValueAs: (value) => value.trim(),
                    })}
                  />
                </Field>
              </FieldGroup>
            </FieldSet>
          )}
          <FieldGroup className="flex flex-col sm:flex-row items-center justify-center">
            <Button
              variant="default"
              size="lg"
              radius="icon"
              className="w-full"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <div className="flex min-h-[100px] items-center justify-center gap-2">
                  <Spinner />
                  Creating...
                </div>
              ) : (
                "Create"
              )}
            </Button>
          </FieldGroup>
        </FieldGroup>
      </form>
    </div>
  );
};

export default TokenCreator;
