import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { getAddress, type Address } from 'viem'
import { StandardERC20ABI } from '@/config/token'

// Default test token address
// const DEFAULT_TEST_TOKEN = getAddress('0x779877A7B0D9E8603169DDBD7836E478B4624789')

export function useMintToken(tokenAddress?: Address) {
  const { address } = useAccount()
  const contractAddress = tokenAddress 

  // Read mintFee from contract
  const { data: mintFee, isLoading: isLoadingFee } = useReadContract({
    address: contractAddress,
    abi: StandardERC20ABI,
    functionName: 'mintFee',
    query: {
      enabled: !!contractAddress,
    },
  })

  // Read amountPerMint from contract
  const { data: amountPerMint, isLoading: isLoadingAmount } = useReadContract({
    address: contractAddress,
    abi: StandardERC20ABI,
    functionName: 'amountPerMint',
    query: {
      enabled: !!contractAddress,
    },
  })

  // Read maxSupply from contract
  const { data: maxSupply } = useReadContract({
    address: contractAddress,
    abi: StandardERC20ABI,
    functionName: 'maxSupply',
    query: {
      enabled: !!contractAddress,
    },
  })

  // Read totalSupply from contract
  const { data: totalSupply } = useReadContract({
    address: contractAddress,
    abi: StandardERC20ABI,
    functionName: 'totalSupply',
    query: {
      enabled: !!contractAddress,
    },
  })

  // Write mint tx
  const {
    writeContractAsync,
    data: hash,
    isPending,
    error,
  } = useWriteContract()

  // Wait for confirm
  const { isLoading: isConfirming, isSuccess } =
    useWaitForTransactionReceipt({ hash })

  // Mint function - mints one time per call
  // To mint multiple times, call this function multiple times
  const mint = async (customFee?: bigint) => {
    if (!address) {
      throw new Error('Please connect your wallet')
    }

    if (!contractAddress) {
      throw new Error('Token address is required')
    }

    const fee = mintFee as bigint | undefined
    const feeToUse = customFee !== undefined ? customFee : (fee || 0n)

    try {
      await writeContractAsync({
        address: contractAddress,
        abi: StandardERC20ABI,
        functionName: 'mint',
        value: feeToUse as bigint,
        gas: 15000000n, // Set gas limit below the cap (16777216)
      })
    } catch (err: any) {
      // Re-throw error
      throw err
    }
  }

  // Calculate number of mints needed for a specific token amount
  const calculateMintCount = (tokenAmount: bigint): number => {
    const amount = amountPerMint as bigint | undefined
    if (!amount || amount === 0n) return 0
    return Number(tokenAmount / amount) + (tokenAmount % amount > 0n ? 1 : 0)
  }

  // Calculate total fee for minting a specific number of times
  const calculateTotalFee = (mintCount: number): bigint => {
    const fee = mintFee as bigint | undefined
    if (!fee || mintCount <= 0) return 0n
    return fee * BigInt(mintCount)
  }

  return {
    mint,
    mintFee: (mintFee as bigint | undefined) || 0n,
    amountPerMint: (amountPerMint as bigint | undefined) || 0n,
    maxSupply: (maxSupply as bigint | undefined) || 0n,
    totalSupply: (totalSupply as bigint | undefined) || 0n,
    calculateMintCount,
    calculateTotalFee,
    isPending,
    isConfirming,
    isSuccess,
    isLoadingFee,
    isLoadingAmount,
    error,
  }
}