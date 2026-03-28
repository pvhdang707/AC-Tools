import { Outlet, useLocation } from "react-router-dom";
import LeftMenu from "@/components/leftMenu/leftMenu";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { useAuth, User } from "@/contexts/AuthContext";

const Home = () => {
  const location = useLocation();
  const { user } = useAuth();
  const getPageName = () => {
    const path = location.pathname;
    if (path.includes("token-creator")) return "Token Creator";
    if (path.includes("token-list")) return "Token List";
    if (path.includes("nft-collection")) return "NFT Collection";
    if (path.includes("nft-list")) return "NFT List";
    if (path.includes("dashboard")) return "Dashboard";
    if (path.includes("profile")) return "Profile";
    if (path.includes("leaderboard")) return "Leaderboard";
    return "Dashboard";
  };

  return (
    <SidebarProvider>
      <LeftMenu />
      <SidebarInset className="flex flex-col min-h-screen">
        <Header
          dashboard={true}
          router={{ name: getPageName() }}
          user={user as unknown as User}
        />
        <main className="bg-gray-100 min-h-screen flex items-start justify-center p-2 sm:p-4 md:p-6">
          <Outlet />
        </main>
        <Footer />
      </SidebarInset>
    </SidebarProvider>
  );
};

export default Home;
