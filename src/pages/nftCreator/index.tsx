import {
  FieldGroup,
  FieldSet,
  FieldLegend,
  FieldDescription,
  Field,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { Icon } from "@/components/ui/icon";

const NftCreator = () => {
  type NftCreatorForm = {
    name: string;
    symbol: string;
    totalSupply: string;
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<NftCreatorForm>();

  const onSubmit = (data: NftCreatorForm) => {
    console.log(data);
  };

  return (
    <div className="w-full sm:w-4/5 flex flex-col items-center justify-center bg-white my-4 sm:my-6 md:my-10 ">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full sm:w-4/5 flex flex-col items-center justify-center space-y-4 sm:space-y-5 md:space-y-6 py-4 sm:py-6 md:py-10 px-2 sm:px-4"
      >
        <FieldGroup>
          <FieldSet>
            <FieldLegend className="font-bold text-center text-lg sm:text-xl md:text-2xl">
              Create NFT Collection
            </FieldLegend>

            <FieldGroup className="flex flex-col sm:flex-row items-center justify-center gap-2">
              <Field>
                <FieldLabel htmlFor="" className="text-sm sm:text-base">
                  {errors.name && (
                    <span className="text-xs text-red-500">* </span>
                  )}
                  Name
                </FieldLabel>
                <Input
                  placeholder="Ex: Zoken"
                  {...register("name", {
                    required: "Name is required",
                    maxLength: {
                      value: 32,
                      message: "Name must be less than 32 characters",
                    },
                    pattern: {
                      value: /^[A-Z0-9 ]+$/,
                      message: "Only uppercase letters and numbers",
                    },
                  })}
                />
                <FieldDescription>
                  Max 32 characters in your name
                </FieldDescription>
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
                  {...register("symbol", {
                    required: "Symbol is required",
                    maxLength: {
                      value: 8,
                      message: "Symbol must be less than 8 characters",
                    },
                    pattern: {
                      value: /^[a-zA-Z0-9 ]+$/,
                      message: "Only uppercase letters and numbers",
                    },
                    setValueAs: (value) => value.toUpperCase(),
                  })}
                />
                <FieldDescription>
                  Max 8 characters in your symbol
                </FieldDescription>
              </Field>
            </FieldGroup>

            <Field>
              <FieldLabel
                htmlFor="checkout-7j9-card-number-uw1"
                className="text-sm sm:text-base"
              >
                {errors.totalSupply && (
                  <span className="text-xs text-red-500">* </span>
                )}
                Total Supply
              </FieldLabel>
              <Input
                placeholder="1"
                {...register("totalSupply", {
                  required: "Total supply is required",
                  valueAsNumber: true,
                  min: {
                    value: 1,
                    message: "Total supply must be greater than 0",
                  },
                })}
              />
              <FieldDescription className="text-xs sm:text-sm">
                Most token use 10B
              </FieldDescription>
            </Field>
          </FieldSet>

          <FieldGroup className="flex flex-col sm:flex-row items-center justify-center gap-2">
            <Button
              variant="default"
              size="lg"
              radius="icon"
              type="submit"
              className="w-full text-sm sm:text-base"
              disabled={isSubmitting}
            >
             
              Create
            </Button>
          </FieldGroup>
        </FieldGroup>
      </form>
    </div>
  );
};

export default NftCreator;
