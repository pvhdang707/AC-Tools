import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./dialog";
import { Button } from "./button";
import { Input } from "./input";
import { Icon } from "./icon";
import { useState } from "react";
import { data, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useForm } from "react-hook-form";
import { Watch } from "react-hook-form";
import { signUp } from "@/services/authService";
import { useToast } from "@/hooks/use-toast";
import {Spinner } from "./spinner" 
const RegisterDialog = ({
  open,
  onOpenChange,
  onSignIn,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSignIn: () => void;
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { toast } = useToast();

  type RegisterForm = {
    walletAddress: string;
    password: string;
    confirmPassword: string;
  };

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>();

  const handleRegister = async (data: RegisterForm) => {
    //reset error and loading state
    setError(null);
    setIsLoading(true);

    try {
      const response: any = await signUp({
        walletAddress: data.walletAddress,
        password: data.password,
        confirmPassword: data.confirmPassword,
      });

      if (response !== null) {
        toast({
          variant: "success",
          title: "Registration successful",
          description: "You can now login to your account",
        });
        onOpenChange(false);

        onSignIn();
      }
    } catch (error) {
      console.error("Registration error:", error);
      setError("Registration failed: " + error);
      toast({
        variant: "destructive",
        title: "Registration failed",
        description: (error as Error).message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = (data: RegisterForm) => {
    handleRegister(data);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[90vw] sm:w-full max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl sm:text-2xl font-bold text-center">
            Register
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
          <div className="grid gap-3">
            <span className="text-sm sm:text-base font-medium">
              Wallet Address
            </span>
            <Input
              size="lg"
              tone="outline"
              placeholder="Enter your wallet address"
              {...register("walletAddress", {
                required: "Wallet address is required",
                pattern: {
                  value: /^0x[a-fA-F0-9]{40}$/,
                  message: "Invalid wallet address",
                },
              })}
            ></Input>
            {errors.walletAddress && (
              <span className="text-xs text-red-500">
                {errors.walletAddress.message}
              </span>
            )}
          </div>
          <div className="grid gap-3">
            <span className="text-sm sm:text-base font-medium">Password</span>
            <Input
              size="lg"
              tone="outline"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className="text-sm sm:text-base"
              rightIcon={
                <Icon
                  variant={showPassword ? "eye" : "eyeOff"}
                  size="sm"
                  alt="eye-off"
                  onClick={() => {
                    setShowPassword(!showPassword);
                  }}
                />
              }
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
            ></Input>
            {errors.password && (
              <span className="text-xs text-red-500">
                {errors.password.message}
              </span>
            )}
          </div>
          <div className="grid gap-3">
            <span className="text-sm sm:text-base font-medium">
              Confirm Password
            </span>
            <Input
              size="lg"
              tone="outline"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Enter your confirm password"
              className="text-sm sm:text-base"
              rightIcon={
                <Icon
                  variant={showConfirmPassword ? "eye" : "eyeOff"}
                  size="sm"
                  alt="eye-off"
                  onClick={() => {
                    setShowConfirmPassword(!showConfirmPassword);
                  }}
                />
              }
              {...register("confirmPassword", {
                required: "Confirm password is required",
                minLength: {
                  value: 6,
                  message: "Confirm password must be at least 6 characters",
                },
                validate: (value) => {
                  if (value !== watch("password")) {
                    return "Confirm password and password do not match";
                  }
                },
              })}
            ></Input>
            {errors.confirmPassword && (
              <span className="text-xs text-red-500">
                {errors.confirmPassword.message}
              </span>
            )}
          </div>
          <Button
            variant="default"
            size="lg"
            radius="icon"
            type="submit"
            disabled={isSubmitting || isLoading}
            className="text-sm sm:text-base"
          >
            {isLoading ? (
              <div className="flex min-h-[100px] items-center justify-center gap-2">
                <Spinner />
                Registering...
              </div>
            ) : (
              "Register"
            )}
          </Button>

          <span
            className="text-sm sm:text-base text-gray-500 text-center cursor-pointer hover:text-ac-green-2"
            onClick={onSignIn}
          >
            You already have an Account?
          </span>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default RegisterDialog;
