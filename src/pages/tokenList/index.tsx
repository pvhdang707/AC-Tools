import { getAllTokens } from "@/services/tokenService";
import RenderTokenList from "@/components/tokenList/RenderTokenList";
import MintDialog from "@/components/tokenList/mintDialog";
import MintTestDialog from "@/components/tokenList/MintTestDialog";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const TokenList = () => {
  const [open, setOpen] = useState(false);
  const [testOpen, setTestOpen] = useState(false);
  
  return (
  <div className="p-4">
    <RenderTokenList fetchFunction={getAllTokens} />
    <div className="mb-4 flex gap-2">
      <Button variant="outline" onClick={() => setTestOpen(true)}>
        Test Mint (Custom Token)
      </Button>
    </div>
    {testOpen && <MintTestDialog open={testOpen} onOpenChange={setTestOpen} />}
  </div>
  );
};

export default TokenList;
