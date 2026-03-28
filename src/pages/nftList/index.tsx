import { columns, DataTable } from "@/components/nftList/dataTable";
import { NftListItem } from "@/components/nftList/dataTable";

export const nftListData: NftListItem[] = [
  {
    nft: {
      name: "NFT 1",
      symbol: "NFT1",
      icon: "./avt.png",
      description: "0x4eb697...A0fB2A",
    },
    supply: 100,
    mintProgress: 100,
  },
  {
    nft: {
      name: "NFT 2",
      symbol: "NFT2",
      icon: "./avt.png",
      description: "0x4eb697...A0fB2A",
    },
    supply: 100,
    mintProgress: 100,
  },
  {
    nft: {
      name: "NFT 3",
      symbol: "NFT3",
      icon: "./avt.png",
      description: "0x4eb697...A0fB2A",
    },
    supply: 100,
    mintProgress: 100,
  },
];

const NftList = () => {
  return <div className="sm:m-2 w-full flex flex-col items-center justify-center bg-white ">
    <DataTable columns={columns} data={nftListData} />
  </div>;
};

export default NftList;
