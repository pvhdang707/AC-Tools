import ProfileCard from "@/components/profileCard";
import TotalNFT from "@/components/total/totalNFT";
import TotalToken from "@/components/total/totalToken";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import NftList from "../nftList";
import { useAuth } from "@/contexts/AuthContext";
import { getTokensByUser } from "@/services/tokenService";
import { useEffect, useState } from "react";
import RenderTokenList from "@/components/tokenList/RenderTokenList";
import { TokenData } from "@/components/tokenList";
import { Address } from "viem";
import { useBalance } from "wagmi";

const ProfilePage = () => {
  const { user } = useAuth();
  const [tokensdata, setTokensData] = useState<TokenData[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const { data: balanceData } = useBalance({ address: user?.walletAddress as Address });

  const handleGetTokens = async () => {
    try{
      setIsLoading(true);
      const response = await getTokensByUser();
      setTokensData(response.data);
    } catch (error) {
      console.error("Error fetching tokens:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    handleGetTokens();
  }, []);

  return (
    <div className="w-full max-w-7xl sm:m-3  ">
      <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
        <div className="w-full lg:w-auto lg:flex-shrink-0">
          <ProfileCard
            username={user?.username ?? ""}
            avatar={"./avt.png"}
            walletAddress={`${user?.walletAddress?.slice(0, 6)}...${
              user?.walletAddress?.slice(-4) ?? "No wallet"
            }`}
            // badge={user?.badge ?? ""}
            balance={balanceData?.value.toString() ?? "unknown"}
            bio={user?.bio ?? "No biography"}
            socialLinks={{
              xUrl: user?.xUrl ?? "",
              githubUrl: user?.githubUrl ?? "",
              telegramUrl: user?.telegramUrl ?? "",
            }}
          />
        </div>

        <div className="flex-1 flex flex-col sm:gap-4 md:gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TotalToken total={isLoading ? 0 : tokensdata.length} />
            <TotalNFT total={0} />
          </div>

          <div className="w-full">
            <Tabs defaultValue="token">
              <TabsList className="w-full sm:w-auto">
                <TabsTrigger
                  value="token"
                  className="text-xs sm:text-sm md:text-base"
                >
                  Token
                </TabsTrigger>
                <TabsTrigger
                  value="nft"
                  className="text-xs sm:text-sm md:text-base"
                >
                  NFT
                </TabsTrigger>
              </TabsList>
              <TabsContent value="token">
                <RenderTokenList fetchFunction={getTokensByUser} />
              </TabsContent>
              <TabsContent value="nft">
                <NftList />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProfilePage;
