import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/home";

import ConnectWallet from "./pages/connectWallet";
import DashboardPage from "./pages/dashboard";
import Profile from "./pages/profile";
import TokenCreator from "./pages/tokenCreator";
import TokenList from "./pages/tokenList";
import NftCreator from "./pages/nftCreator";
import NftList from "./pages/nftList";
import { Toaster } from "@/components/ui/toaster";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PublicRoute from "./components/PublicRoute";
import { config } from "./config/wagmi";
import { WagmiProvider } from "wagmi";
const App = () => {
  const queryClient = new QueryClient();
  return (
    <AuthProvider>
      <Toaster />

      <BrowserRouter>
      <WagmiProvider config={config}> 

        <QueryClientProvider client={queryClient}>
          <Routes>
            <Route
              path="/"
              element={<Navigate to="/connectwallet" replace />}
            />

            <Route
              path="/connectwallet"
              element={
                <PublicRoute>
                  <ConnectWallet />
                </PublicRoute>
              }
            />

            <Route
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            >
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/token-creator" element={<TokenCreator />} />
              <Route path="/token-list" element={<TokenList />} />
              <Route path="/nft-collection" element={<NftCreator />} />
              <Route path="/nft-list" element={<NftList />} />
            </Route>
          </Routes>
        </QueryClientProvider>
        </WagmiProvider>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
