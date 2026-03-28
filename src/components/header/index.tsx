import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { SidebarTrigger } from "../ui/sidebar";
import { Icon } from "../ui/icon";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth, User } from "@/contexts/AuthContext";
import { useState } from "react";
import SignInDialog from "../ui/signindialog";
import RegisterDialog from "../ui/registerdialog";
interface HeaderProps {
  dashboard?: boolean;
  router?: { name?: string };
  user: User | null;
}

const Header = ({ dashboard = false, router, user }: HeaderProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();
  const handleLogout = () => {
    logout();
    navigate("/connectwallet");
  };

  const handleProfile = () => {
    if (location.pathname !== "/profile") {
      navigate("/profile");
    }
  };
  const [activeDialog, setActiveDialog] = useState<
    "signin" | "register" | null
  >(null);

  return dashboard ? (
    <header>
      <div className="flex justify-between items-center px-2 sm:px-4 bg-white">
        <div className="flex items-center gap-2">
          <SidebarTrigger className="lg:hidden" />
          <span className="text-lg sm:text-xl md:text-2xl font-bold ">
            {router?.name}
          </span>
        </div>
        <div className="flex items-center gap-2 py-2 sm:py-4">
          <div className="flex flex-row items-center gap-4 mx-4">
            <div className="flex flex-row items-center gap-2 cursor-pointer" onClick={handleProfile}>
              <Avatar className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8">
                <AvatarImage src={"./avt.png"} />
                <AvatarFallback>
                  {user?.walletAddress?.slice(0, 6)}...
                  {user?.walletAddress?.slice(-4) ?? "0x..."}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col leading-tight group">
                <span className="text-xs sm:text-sm md:text-base font-medium text-black ">
                  {user?.username ?? ""}
                </span>
                <span className="text-xs sm:text-sm md:text-base font-medium text-gray-500">
                  {user?.walletAddress?.slice(0, 6)}...
                  {user?.walletAddress?.slice(-4) ?? "No wallet"}
                </span>
              </div>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Icon variant="arrowDown" size="default" alt="arrow down" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-full" align="start">
                <DropdownMenuItem className="" onClick={handleProfile}>
                  <Icon variant="profile" size="sm" alt="profile" />
                  Profile
                </DropdownMenuItem>

                <DropdownMenuItem className="" onClick={handleLogout}>
                  <Icon variant="logout" size="sm" alt="logout" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  ) : (
    <header>
      <div className="flex justify-between items-center p-4 bg-white">
        <span className="text-xl sm:text-2xl md:text-3xl font-bold text-ac-green-2">
          ACW3
        </span>
        <Button
          variant="default"
          size="sm"
          radius="icon"
          className="text-xs sm:text-sm md:text-base"
          onClick={() => {
            setActiveDialog("signin");
          }}
        >
          Connect
        </Button>
      </div>
      <SignInDialog
        open={activeDialog === "signin"}
        onOpenChange={(open) => !open && setActiveDialog(null)}
        onRegister={() => setActiveDialog("register")}
      />

      <RegisterDialog
        open={activeDialog === "register"}
        onOpenChange={(open) => !open && setActiveDialog(null)}
        onSignIn={() => setActiveDialog("signin")}
      />
    </header>
  );
  
};

export default Header;
