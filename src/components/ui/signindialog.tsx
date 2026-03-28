import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./dialog";
import { Button } from "./button";
import { Input } from "./input";
import { Icon } from "./icon";
import { useState } from "react";
import { data, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { signIn } from "@/services/authService";
import { Spinner } from "./spinner";

const SignInDialog = ({
  open,
  onOpenChange,
  onRegister,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRegister: () => void;
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  type SignInForm = {
    walletAddress: string;
    password: string;
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInForm>();

  const onSubmit = (data: SignInForm) => {
    handleSignIn(data);
  };

  const handleSignIn = async (data: SignInForm) => {
    //reset
    setError(null);
    setIsLoading(true);

    try {
      const response: any = await signIn({
        walletAddress: data.walletAddress,
        password: data.password,
      });

      if (response !== null) {
        toast({
          variant: "success",
          title: "Sign in successful",
          description: "You are now signed in",
        });
        onOpenChange(false);
        login();
      }
    } catch (error) {
      console.error("Sign in error:", error);
      setError("Sign in failed: " + error);
      toast({
        variant: "destructive",
        title: "Sign in failed",
        description: (error as Error).message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[90vw] sm:w-full max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl sm:text-2xl font-bold text-center">
            Sign In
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
              className="text-sm sm:text-base"
              {...register("walletAddress", {
                required: "Wallet address is required",
                pattern: {
                  value: /^0x[a-fA-F0-9]{40}$/g,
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
          <Button
            variant="default"
            size="lg"
            radius="icon"
            type="submit"
            disabled={isSubmitting}
            className="text-sm sm:text-base"
          >
            {isLoading ? (
              <div className="flex min-h-[100px] items-center justify-center gap-2">
                <Spinner />
                Signing in...
              </div>
            ) : (
              "Sign in"
            )}
          </Button>

          <span
            className="text-sm sm:text-base text-gray-500 text-center cursor-pointer hover:text-ac-green-2"
            onClick={onRegister}
          >
            You haven't Account?
          </span>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default SignInDialog;
