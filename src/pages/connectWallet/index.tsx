import Footer from "@/components/footer";
import Header from "@/components/header";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth, User } from "@/contexts/AuthContext";
import SignInDialog from "@/components/ui/signindialog";
import RegisterDialog from "@/components/ui/registerdialog";
import { useAccount, useBalance, useSignMessage, useSwitchChain } from "wagmi";
import { useConnect } from "wagmi";
import { config } from "@/config/wagmi";
import { sepolia } from "@/config/sepolia";
import { loginWithWallet, requestWalletProfile } from "@/services/authService";
import { toast } from "sonner";

const ConnectWallet = () => {
  const [activeDialog, setActiveDialog] = useState<
    "signin" | "register" | null
  >(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();
  const processingRef = useRef(false);

  const { connect, isPending: isConnectingWallet } = useConnect();
  const { address, isConnected, chainId } = useAccount();
  const { signMessageAsync, isPending: isSigning } = useSignMessage();
  const { switchChain, isPending: isSwitchingChain } = useSwitchChain();

  // handle wallet connection and login
  useEffect(() => {
    const processWalletLogin = async () => {
      if (
        isConnected &&
        address &&
        !processingRef.current &&
        isConnecting &&
        !isConnectingWallet
      ) {
        processingRef.current = true;
        setIsProcessing(true);

        try {
          // /users/request to get message
          const requestResponse = await requestWalletProfile(address);
          const message = requestResponse.data;

          if (!message) {
            throw new Error("Cannot get message from server");
          }

          // sign message on metamask
          const signature = await signMessageAsync({ message });

          if (!signature) {
            throw new Error("Cannot sign message");
          }

          // /users/login with signature
          const loginResponse = await loginWithWallet({
            walletAddress: address,
            signature: signature,
            message: message,
          });

          if (loginResponse) {
            // login, update AuthContext
            await login();
            toast.success("Wallet connected and login successful!");
            navigate("/dashboard");
          }
          
        } catch (error: any) {
          console.error("Error during login:", error);
          toast.error(error?.message || "An error occurred during login");
        } finally {
          setIsProcessing(false);
          setIsConnecting(false);
          processingRef.current = false;
        }
      }
    };

    processWalletLogin();
  }, [
    isConnected,
    address,
    isConnecting,
    isConnectingWallet,
    signMessageAsync,
    login,
    navigate,
    chainId,
  ]);

  useEffect(() => {
    const switchChainToSepolia = async () => {
      if (chainId !== sepolia.id && !isSwitchingChain) {
        try {
          await switchChain({ chainId: sepolia.id });
          toast.success("Switched to Sepolia network");
        } catch (error: any) {
          console.error("Error switching chain:", error);
          toast.error(
            "Cannot switch to Sepolia network. Please switch manually."
          );
        }
      }
    };

    switchChainToSepolia();
  }, [isConnected, chainId, switchChain, isSwitchingChain]);

  // handle connect wallet
  const handleConnectWallet = async () => {
    try {
      setIsConnecting(true);

      // connect metaMask, switch to Sepolia network (chainId 11155111)
      await connect({
        connector: config.connectors[0],
        chainId: sepolia.id,
      });
    } catch (error: any) {
      console.error("Error connecting wallet:", error);
      toast.error("Cannot connect wallet. Please try again.");
      setIsConnecting(false);
      processingRef.current = false;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header user={null as unknown as User} />

      <main className="flex-1 bg-gray-100 p-2 sm:p-4 md:p-6">
        <div className="w-full h-[calc(100vh-200px)] rounded-3xl bg-image-connect-wallet bg-cover bg-center flex items-center justify-center">
          <div className="max-w-4xl text-center flex flex-col items-center gap-4">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold">
              Tokens & NFT with Ease
            </h1>

            <p className="text-xs sm:text-sm md:text-base text-gray-500">
              Launch Token, Liquidity, Airdrops and much more. <br />
              Effortless and without coding.
            </p>

            <Button
              variant="outline"
              size="lg"
              className="text-ac-green-2 text-xs sm:text-sm md:text-base"
              onClick={handleConnectWallet}
              disabled={
                isConnectingWallet ||
                isSigning ||
                isProcessing ||
                isSwitchingChain
              }
            >
              {isSwitchingChain
                ? "Switching chain..."
                : isConnectingWallet
                ? "Connecting..."
                : isSigning
                ? "Signing message..."
                : isProcessing
                ? "Processing..."
                : "Connect Wallet"}
            </Button>
          </div>
        </div>
      </main>

      <Footer />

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
    </div>
  );
};

export default ConnectWallet;
