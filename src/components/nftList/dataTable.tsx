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
  import NftMintDialog from "./nftMintDialog";
  
  export type NftListItem = {
    nft: {
      name: string;
      symbol: string;
      icon: string;
      description: string;
    };
  
    supply: number;
    mintProgress: number;
  };
  
  export const columns: ColumnDef<NftListItem>[] = [
    {
      accessorKey: "nft",
      header: "NFT",
      cell: ({ row }) => {
        const nft = row.original.nft;
        return (
          <div className="flex items-center gap-2 sm:gap-3">
            <Avatar className="h-7 w-7">
              <AvatarImage src={nft.icon} />
              <AvatarFallback>{nft.symbol[0]}</AvatarFallback>
            </Avatar>
  
            <div className="leading-tight">
              <div className="flex items-center gap-1 flex-wrap">
                <p className="text-xs sm:text-sm font-medium">{nft.name}</p>
                <p className="text-xs sm:text-sm text-muted-foreground group-hover:text-white">
                  {nft.symbol}
                </p>
              </div>
              <div className="flex items-center gap-1 cursor-pointer">
                <p className="text-xs sm:text-sm text-muted-foreground group-hover:text-white">
                  {nft.description}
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
  
    {
      accessorKey: "mintProgress",
      header: "Mint Progress",
      cell: ({ row }) => {
        return <Progress value={row.original.mintProgress} className="h-2" />;
      },
    },
  
    {
      accessorKey: "mint",
      header: "Action",
      
    },
  ];
  
  export function DataTable({
    columns,
    data,
  }: {
    columns: ColumnDef<NftListItem>[];
    data: NftListItem[];
  }) {
    const [open, setOpen] = useState(false);
    const [selectedNft, setSelectedNft] = useState<NftListItem | null>(null);
    const table = useReactTable({
      data,
      columns,
      getCoreRowModel: getCoreRowModel(),
    });
  
    return (
      <div className="w-full">
        <div className="rounded-lg">
          <Table className="border-none border-separate border-spacing-0">
            <TableHeader className="bg-white rounded-t-lg text-black  ">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id} className="border-0">
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      className={cn(
                        "text-black p-2 sm:p-3 text-xs sm:text-sm",
                        header.id === "nft" 
                          ? "text-left"
                          : "text-center"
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
  
  
              {table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  className="group hover:bg-ac-green-2 hover:text-white cursor-pointer bg-white text-black border-0"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className={cn(
                      "p-1 sm:p-2 text-xs sm:text-sm",
                      cell.column.id === "nft" 
                        ? "text-left"
                        : "text-center"
                    )}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
  
                      {cell.column.id === "mint" && (
                        <Button 
                          variant="secondary" 
                          className="text-xs sm:text-sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedNft(row.original);
                            setOpen(true);
                          }}
                        >
                          Mint
                        </Button>
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        {selectedNft && (
          <NftMintDialog 
            open={open} 
            nft={selectedNft} 
            onOpenChange={(isOpen) => {
              setOpen(isOpen);
              if (!isOpen) {
                setSelectedNft(null);
              }
            }} 
          />
        )}
      </div>
    );
  }
  