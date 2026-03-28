import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

import { columns, DashboardTable, dashboardItem } from "@/components/dataTable";

export const dashboardData: dashboardItem[] = Array.from(
  { length: 10 },
  (_, i) => ({
    rank: i + 1,
    token: {
      name: "promptbidder",
      symbol: "DUPE",
      icon: "./avt.png",
    },
    creator: null,
    change24h: 24,
    marketCap: "$32.88M",
    volume24h: "$4.31M",
    price: "$0.032878",
  })
);

export const dashboardDataBase: dashboardItem[] = [];

const DashboardPage = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center bg-white ">
      <main className="flex-1 bg-white p-2 sm:p-4 md:p-6 w-full">
        <div className="text-center space-y-2 sm:space-y-3 md:space-y-4">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold">
            ACW3 Dashboard
          </h1>
          <p className="text-xs sm:text-sm md:text-base">
            Discover the top cults on
            <span className="text-ac-green-2 font-medium"> ACW3</span>
          </p>

          <div className="flex flex-col items-center justify-center gap-2 sm:gap-3 pt-2 sm:pt-4">
            <Button
              variant="outline"
              size="lg"
              radius="default"
              className="text-ac-green-2 text-xs sm:text-sm md:text-base w-full sm:w-auto"
            >
              <Icon variant="x" size="sm" alt="x" />
              Made by ACW3
            </Button>

            <Button
              variant="default"
              size="lg"
              radius="icon"
              className="text-xs sm:text-sm md:text-base w-full sm:w-auto"
            >
              This dashboard has been coined
              <span className="font-semibold"> ACW3</span>
              <Icon variant="copy" size="sm" alt="copy" />
            </Button>

            <div className="mt-3 sm:mt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-6 text-xs sm:text-sm md:text-base">
              <div className="flex items-center gap-1">
                <span className="font-medium">MC:</span>
                <span>$162.77K</span>
              </div>
              <div className="flex items-center gap-1 text-red-500">
                <Icon variant="trendingDown" size="sm" alt="trendingDown" />
                <span className="font-medium">1h: -3.34%</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="font-medium">24h Vol:</span>
                <span>$8.55K</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 sm:mt-6 p-1 sm:p-2 border border-ac-green-1 bg-ac-green-3 rounded-lg">
          <Tabs defaultValue="BNB Chain" className="w-full sm:w-auto py-3 ">
            <TabsList className="w-full sm:w-auto bg-transparent flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 p-2 sm:p-3">
              <div className="flex items-center gap-2">
                <Icon variant="chartColumn" size="sm" alt="chartColumn" />
                <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold">
                  Top 50 Creators
                </h2>
              </div>
              <div>
                <TabsTrigger
                  value="BNB Chain"
                  className="text-xs sm:text-sm md:text-base p-3 data-[state=active]:bg-ac-green-1 data-[state=active]:text-white"
                >
                  BNB Chain
                </TabsTrigger>
                <TabsTrigger
                  value="Base"
                  className="text-xs sm:text-sm md:text-base p-3 data-[state=active]:bg-ac-green-1 data-[state=active]:text-white"
                >
                  Base
                </TabsTrigger>
              </div>
            </TabsList>
            <TabsContent value="BNB Chain">
              <DashboardTable columns={columns} data={dashboardData} />
            </TabsContent>
            <TabsContent value="Base">
              <DashboardTable columns={columns} data={dashboardDataBase} />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
