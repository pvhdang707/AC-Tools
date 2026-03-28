import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { ColumnDef } from "@tanstack/react-table";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/utils/cn";
import { Icon } from "../ui/icon";
import { useIsMobile } from "@/hooks/useMobile";

export type dashboardItem = {
  rank: number;
  token: {
    name: string;
    symbol: string;
    icon: string;
  };
  creator: string | null;
  change24h: number;
  marketCap: string;
  volume24h: string;
  price: string;
};

export const columns: ColumnDef<dashboardItem>[] = [
  {
    accessorKey: "rank",
    header: "Rank",
    cell: ({ row }) => (
      <span className="font-medium">#{row.original.rank}</span>
    ),
  },

  {
    accessorKey: "token",
    header: "Token",
    cell: ({ row }) => {
      const token = row.original.token;
      return (
        <div className="flex items-center gap-3">
          <Avatar className="h-7 w-7">
            <AvatarImage src={token.icon} />
            <AvatarFallback>{token.symbol[0]}</AvatarFallback>
          </Avatar>

          <div className="leading-tight">
            <p className="font-medium">{token.name}</p>
            <div className="flex items-center gap-1 cursor-pointer">
              <p className="text-xs text-muted-foreground group-hover:text-white">
                ${token.symbol}
              </p>
              <Icon
                variant="copy"
                size="sm"
                alt="copy"
                className="brightness-0 group-hover:brightness-0 group-hover:invert"
              />
            </div>
          </div>
        </div>
      );
    },
  },

  {
    accessorKey: "creator",
    header: "Creator",
    cell: ({ row }) =>
      row.original.creator ?? (
        <span className="text-muted-foreground group-hover:text-white">
          N/A
        </span>
      ),
  },

  {
    accessorKey: "change24h",
    header: "24h Chg",
    cell: ({ row }) => {
      const value = row.original.change24h;
      return (
        <span
          className={cn(
            "font-medium",
            value > 0 ? "text-green-500" : "text-red-500"
          )}
        >
          {value > 0 ? "+" : ""}
          {value}%
        </span>
      );
    },
  },

  {
    accessorKey: "marketCap",
    header: "Market Cap",
  },

  {
    accessorKey: "volume24h",
    header: "Volume (24h)",
  },

  {
    accessorKey: "price",
    header: "Token Price",
  },
];

export function DashboardTable({ columns, data }: any) {
  const isMobile = useIsMobile();
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (isMobile) {
    return (
      <div className="w-full bg-ac-green-3 p-1 sm:p-2 space-y-3">
        {table.getRowModel().rows.map((row) => {
          const item: dashboardItem = row.original as dashboardItem;
          return (
            <div
              key={row.id}
              className="bg-white rounded-lg p-4 border border-ac-green-1 hover:bg-ac-green-1 hover:text-white transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-lg text-ac-green-1 group-hover:text-white">
                    #{item.rank}
                  </span>
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={item.token.icon} />
                    <AvatarFallback>{item.token.symbol[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-sm">{item.token.name}</p>
                    <div className="flex items-center gap-1">
                      <p className="text-xs text-muted-foreground group-hover:text-white">
                        ${item.token.symbol}
                      </p>
                      <Icon
                        variant="copy"
                        size="sm"
                        alt="copy"
                        className="brightness-0 group-hover:brightness-0 group-hover:invert"
                      />
                    </div>
                  </div>
                </div>
                <span
                  className={cn(
                    "font-semibold text-sm",
                    item.change24h > 0 ? "text-green-500" : "text-red-500"
                  )}
                >
                  {item.change24h > 0 ? "+" : ""}
                  {item.change24h}%
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-ac-green-1">
                <div>
                  <p className="text-xs text-muted-foreground group-hover:text-white/80 mb-1">
                    Market Cap
                  </p>
                  <p className="font-medium text-sm">{item.marketCap}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground group-hover:text-white/80 mb-1">
                    Volume (24h)
                  </p>
                  <p className="font-medium text-sm">{item.volume24h}</p>
                </div>
                <div className="col-span-1">
                  <p className="text-xs text-muted-foreground group-hover:text-white/80 mb-1">
                    Creator
                  </p>
                  <p className="font-medium text-sm">{item.creator ?? "N/A"}</p>
                </div>
                <div className="col-span-1">
                  <p className="text-xs text-muted-foreground group-hover:text-white/80 mb-1">
                    Token Price
                  </p>
                  <p className="font-medium text-sm">{item.price}</p>
                </div>

                
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="bg-ac-green-3 p-4">
      <Table className="border-none">
        <TableHeader className="bg-[#009E991A]  p-3 rounded-t-lg hover:bg-[#009E991A]">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id} className="text-ac-green-1 p-3 ">
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody className="">
          {table.getRowModel().rows.map((row) => (
            <TableRow
              key={row.id}
              className="group hover:bg-ac-green-1 hover:text-white cursor-pointer text-black"
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
