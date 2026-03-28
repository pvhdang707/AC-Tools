import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { ProfileCardProps } from "./index";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Icon } from "../ui/icon";
import { useForm } from "react-hook-form";
import { updateProfile } from "@/services/userService";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Spinner } from "../ui/spinner";

const EditProfileDialog = ({
  open,
  onOpenChange,
  profile,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  profile: ProfileCardProps;
}) => {
  type EditProfileForm = {
    username: string;
    bio: string;
    xUrl: string;
    githubUrl: string;
    telegramUrl: string;
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EditProfileForm>();

  const {toast} = useToast();
  const { refreshProfile } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleUpdateProfile = async (data: EditProfileForm) => {
    setIsLoading(true);
    try{
      const response= await updateProfile(data);
      if(response){
        toast({
          variant: "success",
          title: "Profile updated successfully",
          description: "Your profile has been updated",
        })
        // Refresh profile sau khi update thành công
        await refreshProfile();
      }
    } catch (error){
      console.error('Update profile error:', error);
      toast({
        variant: "destructive",
        title: "Update profile failed",
        description: (error as Error).message,
      })
    } finally{
      setIsLoading(false);
    }
  }

  const onSubmit = (data: EditProfileForm) => {
    handleUpdateProfile(data).then(() => {
      onOpenChange(false);
    });
  };


  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      
        <DialogTrigger asChild>
          <Button
            variant="default"
            size="lg"
            radius="lg"
            className="w-full  font-medium"
          >
            Edit Profile
          </Button>
        </DialogTrigger>
        <DialogContent className="w-[90vw] sm:w-full max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl sm:text-2xl font-bold text-center">
              Edit profile
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
            <div className="grid gap-3">
              <Label
                htmlFor="name-1"
                className="text-xs sm:text-sm font-bold text-black"
              >
                Name
              </Label>
              <Input defaultValue={profile.username} {...register("username", {
                maxLength: {
                  value: 32,
                  message: "Name must be less than 32 characters",
                },
                pattern: {
                  value: /^[a-z0-9_]+$/,
                  message: "Lowercase, numbers, underscore only",
                },
              })} />
              {errors.username && (
                <span className="text-xs text-red-500">
                  {errors.username.message}
                </span>
              )}
            </div>
            <div className="grid gap-3">
              <Label
                htmlFor="biography-1"
                className="text-xs sm:text-sm font-bold text-black"
              >
                Biography
              </Label>
              <Textarea
                className="flex items-center gap-2 rounded-lg border border-transparent bg-[#f3fafa] text-xs sm:text-sm text-[#6b7a84] shadow-sm transition focus-within:border-[#00aead]/60 focus-within:ring-2 focus-within:ring-[#00aead]/25 disabled:cursor-not-allowed disabled:opacity-60 "
                placeholder="Enter your biography"
                
                defaultValue={profile.bio}
                rows={4}
                {...register("bio", {
                  maxLength: {
                    value: 150,
                    message: "Bio must be less than 150 characters",
                  },
                  setValueAs: (value) => value.trim(),
                })}
              />
              {errors.bio && (
                <span className="text-xs text-red-500">
                  {errors.bio.message}
                </span>
              )}
            </div>

          <div>
            <Label
              htmlFor="avatar-1"
              className="text-xs sm:text-sm font-bold text-black"
            >
              Social Links
            </Label>
            <div className="grid gap-3">
              <Input
                id="x-1"
                placeholder="Enter your X URL"
                className="text-xs sm:text-sm"
                leftIcon={
                  <Icon variant="x" size="default" alt="X" />
                }
                defaultValue={profile.socialLinks?.xUrl}
                {...register("xUrl", {
                  pattern: {
                    value: /^https?:\/\/(?:www\.)?x\.com\/[a-zA-Z0-9_]+$/,
                    message: "Invalid X URL",
                  },
                })}
              />
              {errors.xUrl && (
                <span className="text-xs text-red-500">
                  {errors.xUrl.message}
                </span>
              )}
            </div>
            <div className="grid gap-3">
              <Input
                id="github-1"
                placeholder="Enter your GitHub URL"
                className="text-xs sm:text-sm"
                leftIcon={<Icon variant="github" size="default" alt="GitHub" />}
                defaultValue={profile.socialLinks?.githubUrl}
                {...register("githubUrl", {
                  pattern: {
                    value: /^(https?:\/\/)?(www\.)?github\.com\/[a-zA-Z0-9_-]{1,40}\/?$/,
                    message: "Invalid GitHub URL",
                  },
                })}
              />
              {errors.githubUrl && (
                <span className="text-xs text-red-500">
                  {errors.githubUrl.message}
                </span>
              )}
            </div>
            <div className="grid gap-3">
              <Input
                id="telegramUrl-1"
                placeholder="Enter your Telegram URL"
                className="text-xs sm:text-sm"
                leftIcon={
                  <Icon variant="telegram" size="default" alt="Telegram" />
                }
                defaultValue={profile.socialLinks?.telegramUrl}
                {...register("telegramUrl", {
                  pattern: {
                    value: /(https?:\/\/)?(www\.)?(t\.me|telegram\.dog|telegram\.me)\/[A-Za-z0-9](?:[A-Za-z0-9_]{2,30}[A-Za-z0-9])?\/?/
,
                    message: "Invalid Telegram URL",
                  },
                })}
              />
            </div>
            {errors.telegramUrl && (
              <span className="text-xs text-red-500">
                {errors.telegramUrl.message}
              </span>
            )}
          </div>
          <DialogFooter className="pt-2 sm:pt-4">
            <Button
              variant="default"
              size="lg"
              radius="lg"
              className="w-full text-xs sm:text-sm font-medium"
              disabled={isLoading}
              type="submit"
            >
              {isLoading ? (
                <Spinner/>
              ) : (
                "Save"
              )}
            </Button>
          </DialogFooter>
          </form>
        </DialogContent>
    </Dialog>
  );
};

export default EditProfileDialog;
