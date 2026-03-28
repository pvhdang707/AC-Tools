import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
import { Icon } from "../ui/icon";
import EditProfileDialog from "./editProfileDialog";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export interface ProfileCardProps {
  username?: string;
  avatar?: string;
  walletAddress?: string;
  badge?: string;
  balance?: string;
  bio?: string;
  socialLinks?: {
    xUrl?: string;
    githubUrl?: string;
    telegramUrl?: string;
  };
}

const ProfileCard = ({
  username,
  walletAddress,
  avatar,
  badge,
  balance,
  bio,
  socialLinks,
}: ProfileCardProps) => {
  const [open, setOpen] = useState(false);
  const {toast} = useToast();

  return (
    <Card className="w-full max-w-md bg-white rounded-lg overflow-x-auto">
      <CardHeader className="pb-2 sm:pb-4">
        <div className="flex items-start gap-2 sm:gap-3">
          <div className="relative">
            <Avatar className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16">
              <AvatarImage
                src={avatar}
                alt={username}
                className="bg-gradient-to-br from-cyan-400 to-teal-500"
              />
              <AvatarFallback className="bg-gradient-to-br from-cyan-400 to-teal-500 text-white text-sm sm:text-base md:text-lg font-semibold">
                {username?.[0]?.toUpperCase() || "J"}
              </AvatarFallback>
            </Avatar>
            {badge && (
              <Badge
                variant="destructive"
                className="absolute -top-1 -right-1 h-4 sm:h-5 px-1 sm:px-1.5 text-[9px] sm:text-[10px] font-semibold rounded-md"
              >
                {badge}
              </Badge>
            )}
          </div>

          <div className="flex flex-col gap-1 flex-1">
            <h3 className="text-base sm:text-lg font-bold text-black">
              {username}
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 font-normal">
              {walletAddress}
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-2 sm:space-y-4">
        <div className="flex flex-col gap-1">
          <span className="text-xs sm:text-sm font-bold text-black">
            Balance
          </span>
          <span className="text-xs sm:text-sm text-gray-700">{balance}</span>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs sm:text-sm font-bold text-black">
            Biography
          </span>
          <span className="text-xs sm:text-sm text-gray-500">{bio}</span>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs sm:text-sm font-bold text-black">
            Social Links
          </span>
          <div className="flex flex-col items-start gap-2 sm:gap-3 mt-1">
            <div className="flex flex-row items-center gap-2">
              <Icon variant="x" size="default" alt="X" 
              onClick={()=>{
                if(socialLinks?.xUrl!==""){
                  window.open(socialLinks?.xUrl, "_blank");
                }else{
                  
                  toast({
                    variant: "warning",
                    title: "No X URL",
                    description: "Please add your X URL",
                  });
                }
              }}
              />
              <Icon variant="github" size="default" alt="GitHub" 
              onClick={()=>{
                if(socialLinks?.githubUrl!==""){
                  window.open(socialLinks?.githubUrl, "_blank");
                }else{
                  
                  toast({
                    variant: "warning",
                    title: "No GitHub URL",
                    description: "Please add your GitHub URL",
                  });
                }
              }}
              />
              <Icon variant="telegram" size="default" alt="Telegram" 
              onClick={()=>{
                if(socialLinks?.telegramUrl!==""){
                  window.open(socialLinks?.telegramUrl, "_blank");
                }else{
                  
                  toast({
                    variant: "warning",
                    title: "No Telegram URL",
                    description: "Please add your Telegram URL",
                  });
                }
              }}
              />
              
            </div>
           
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-2 sm:pt-4">
        <EditProfileDialog
          open={open}
          onOpenChange={setOpen}
          profile={{
            username: username,
            walletAddress: walletAddress,
            avatar: avatar,
            bio: bio,
            socialLinks: socialLinks,
          }}
        />
      </CardFooter>
    </Card>
  );
};

export default ProfileCard;
