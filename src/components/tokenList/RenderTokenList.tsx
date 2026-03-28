import { columns, DataTable } from "@/components/tokenList";
import { useState, useEffect } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
  PaginationLink,
} from "@/components/ui/pagination";
import { TokenData } from "@/components/tokenList";
import { Spinner } from "../ui/spinner";

interface ApiResponse {
  data: TokenData[];
  pagination?: {
    total: number;
    page: number;
    limit: number;
  };
}

type RenderTokenListProps = {
  fetchFunction: (page: number, limit: number) => Promise<ApiResponse>;
};

const RenderTokenList = ({ fetchFunction }: RenderTokenListProps) => {
  const [tokensdata, setTokensData] = useState<TokenData[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const pageSize = 10;

  const handleGetTokens = async (page: number = 1, limit: number = 10) => {
    try {
      setIsLoading(true);
      const response = await fetchFunction(currentPage, pageSize);
      setTokensData(response.data);
      setTotalPages(Math.ceil((response.pagination?.total || 0) / limit));
    } catch (error) {
      console.error("Error fetching tokens:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    handleGetTokens(currentPage, pageSize);
  }, [currentPage]);

  const renderPaginationNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;

    // if totalPages < maxVisible, show all pages
    if (totalPages < maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // currentPage near start
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push("ellipsis");
        pages.push(totalPages);
      }

      // currentPage near end
      else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push("ellipsis");
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      }
      // currentPage in middle
      else {
        pages.push(1);
        pages.push("ellipsis");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push("ellipsis");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    handleGetTokens(page, pageSize);
  };

  return (
    <div className="sm:m-2 p-2 w-full flex flex-col items-center justify-center bg-white rounded-lg">
      {tokensdata.length > 0 && !isLoading ? (
        <div className="w-full">
          <DataTable columns={columns} data={tokensdata} />

          <Pagination className="mt-4 p-2">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (currentPage > 1) {
                      handlePageChange(currentPage - 1);
                    }
                  }}
                  className={
                    currentPage === 1
                      ? "pointer-events-none opacity-50"
                      : "cursor-pointer"
                  }
                />
              </PaginationItem>
              {renderPaginationNumbers().map((page, index) => (
                <PaginationItem key={index}>
                  {page === "ellipsis" ? (
                    <PaginationEllipsis />
                  ) : (
                    <PaginationLink
                      href="#"
                      isActive={currentPage === page}
                      onClick={(e) => {
                        e.preventDefault();
                        if (currentPage !== page) {
                          handlePageChange(page as number);
                        }
                      }}
                      className="cursor-pointer"
                    >
                      {page}
                    </PaginationLink>
                  )}
                </PaginationItem>
              ))}

              <PaginationItem>
                <PaginationNext
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (currentPage < totalPages) {
                      handlePageChange(currentPage + 1);
                    }
                  }}
                  className={
                    currentPage === totalPages
                      ? "pointer-events-none opacity-50"
                      : "cursor-pointer"
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      ) : isLoading ? (
        <div className="flex min-h-[100px] items-center justify-center gap-2">
          <Spinner /> 
          Loading...
        </div>
      ) : (
        <div className="flex min-h-[100px] items-center justify-center">
          <p className="text-sm text-gray-500">No tokens found</p>
        </div>
      )}
    </div>
  );
};

export default RenderTokenList;
