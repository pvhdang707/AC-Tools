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
import { Progress } from "../ui/progress";
import { Button } from "../ui/button";
import { useState } from "react";
import MintDialog from "./mintDialog";
import { toast, useToast } from "@/hooks/use-toast";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "../ui/hover-card";

export type TokenData = {
  _id: string;
  name: string;
  symbol: string;
  decimals: number;
  supply: number;
  image: string;
  description: string;
  websiteUrl: string;
  telegramUrl: string;
  discordUrl: string;
  xUrl: string;
  owner: string;
};

export const columns: ColumnDef<TokenData>[] = [
  {
    accessorKey: "token",
    header: "Tokens",
    cell: ({ row }) => {
      const token = row.original.name;
      return (
        <div className="flex items-center gap-2 sm:gap-3">
          <Avatar className="h-7 w-7">
            <AvatarImage
              src={`${import.meta.env.VITE_API_IMG_BASE_URL}${
                row.original.image
              }`}
              alt={row.original.name}
            />
            <AvatarFallback>{row.original.name[0]}</AvatarFallback>
          </Avatar>

          <div className="leading-tight">
            <div className="flex items-center gap-1 flex-wrap">
              <p className="text-xs sm:text-sm font-medium">
                {row.original.name}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground group-hover:text-white">
                {row.original.symbol}
              </p>
            </div>
            <div className="flex items-center gap-1 cursor-pointe flex-wrap">
              <p className="text-xs sm:text-sm text-muted-foreground group-hover:text-white">
                {row.original.description}
              </p>
              <Icon
                variant="copy"
                size="sm"
                alt="copy"
                className="brightness-0 group-hover:brightness-0 group-hover:invert"
                onClick={() => {
                  navigator.clipboard.writeText(row.original.name + " " + row.original.symbol);
                  toast({
                    variant: "default",
                    title: "Copied to clipboard",
                    
                  })
                }}
              />
            </div>
          </div>
        </div>
      );
    },
  },

  {
    accessorKey: "balance",
    header: "Balance",
    cell: ({ row }) => (
      <div className="text-xs sm:text-sm">
        {/* {row.original.balance ?? (
          <span className="text-xs sm:text-sm text-muted-foreground group-hover:text-white">
            N/A
          </span>
        )} */}
      </div>
    ),
  },

  {
    accessorKey: "supply",
    header: "% of Supply",
    cell: ({ row }) => {
      const value = row.original.supply;
      return (
        <div className="text-xs sm:text-sm">
          <span
            className={cn(
              "text-xs sm:text-sm font-medium",
              value > 0 ? "text-green-500" : "text-red-500"
            )}
          >
            {value > 0 ? "+" : ""}
            {value}%
          </span>
        </div>
      );
    },
  },

  // {
  //   accessorKey: "mintProgress",
  //   header: "Mint Progress",
  //   cell: ({ row }) => {
  //     return <Progress value={row.original.mintProgress} className="h-2" />;
  //   },
  // },

  {
    accessorKey: "mint",
    header: "Action",
  },
];

export function DataTable({
  columns,
  data,
}: {
  columns: ColumnDef<TokenData>[];
  data: TokenData[];
}) {
  const [open, setOpen] = useState(false);
  const [selectedToken, setSelectedToken] = useState<TokenData | null>(null);
  const { toast } = useToast();
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="w-full">
      <div className="">
        <Table className="border-none border-separate border-spacing-0">
          <TableHeader className="bg-white rounded-t-lg text-black ">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="border-0">
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className={cn(
                      "text-black p-2 sm:p-3 text-xs sm:text-sm",
                      header.id === "token" ? "text-left" : "text-center"
                    )}
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            <TableRow className="border-0 pointer-events-none">
              {table.getAllColumns().map((column) => (
                <TableCell
                  key={`spacer-${column.id}`}
                  className="h-3 p-0 border-0 bg-transparent"
                />
              ))}
            </TableRow>

            {table.getRowModel().rows.map((row, index) => (
              <HoverCard>
                <HoverCardTrigger asChild>
                  <TableRow
                    key={index}
                    className="group hover:bg-ac-green-2 hover:text-white cursor-pointer bg-white text-black border-0"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        className={cn(
                          "p-1 sm:p-2 text-xs sm:text-sm  ",
                          cell.column.id === "token"
                            ? "text-left"
                            : "text-center"
                        )}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}

                        {cell.column.id === "mint" && (
                          <Button
                            variant="secondary"
                            className="text-xs sm:text-sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedToken(row.original);
                              setOpen(true);
                            }}
                          >
                            Mint
                          </Button>
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                </HoverCardTrigger>
                <HoverCardContent className="w-80">
                  <div className="flex  gap-4">
                    <Avatar>
                      <AvatarImage
                        src={`${import.meta.env.VITE_API_IMG_BASE_URL}${
                          row.original.image
                        }`}
                        alt={row.original.name}
                      />
                      <AvatarFallback>{row.original.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-semibold">
                          {row.original.name}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {row.original.symbol}
                        </p>
                      </div>
                      <p className="text-sm">{row.original.description}</p>
                      <div className="text-muted-foreground text-xs">
                        Supply: {row.original.supply} {row.original.symbol}
                      </div>
                      <div className="text-muted-foreground text-xs">
                        <a
                          className="flex items-center gap-2 hover:text-ac-green-2"
                          href={row.original.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Icon variant="web" size="sm" alt="web" /> :{" "}
                          {row.original.websiteUrl}
                        </a>
                      </div>
                      <div className="text-muted-foreground text-xs">
                        <a
                          className="flex items-center gap-2 hover:text-ac-green-2"
                          href={row.original.telegramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Icon variant="telegram" size="sm" alt="telegram" /> :{" "}
                          {row.original.telegramUrl}
                        </a>
                      </div>
                      <div className="text-muted-foreground text-xs">
                        <a
                          className="flex items-center gap-2 hover:text-ac-green-2"
                          href={row.original.discordUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Icon variant="discord" size="sm" alt="discord" /> :{" "}
                          {row.original.discordUrl}
                        </a>
                      </div>
                      <div className="text-muted-foreground text-xs">
                        <a
                          className="flex items-center gap-2 hover:text-ac-green-2"
                          href={row.original.xUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Icon variant="x" size="sm" alt="x" /> :{" "}
                          {row.original.xUrl}
                        </a>
                      </div>
                    </div>
                  </div>
                </HoverCardContent>
              </HoverCard>
            ))}
          </TableBody>
        </Table>
      </div>
      {selectedToken && (
        <MintDialog
          open={open}
          token={selectedToken}
          onOpenChange={(isOpen) => {
            setOpen(isOpen);
            if (!isOpen) {
              setSelectedToken(null);
            }
          }}
        />
      )}
    </div>
  );
}
