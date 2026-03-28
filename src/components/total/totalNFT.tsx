import { Card, CardHeader, CardContent, CardTitle } from "../ui/card";

const TotalNFT = ({ total }: { total: number }) => {
  return (
    <Card className="w-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-xs sm:text-sm font-bold text-black">Total NFTs</CardTitle>
      </CardHeader>
      <CardContent>
        <h3 className="text-sm sm:text-base font-bold text-black">{total}</h3>
      </CardContent>
    </Card>
  );
};
export default TotalNFT;