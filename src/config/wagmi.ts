import { createConfig, http, injected } from 'wagmi'
import { sepolia } from './sepolia'
import { metaMask } from 'wagmi/connectors'
import type { Connector as WagmiConnector, CreateConnectorFn } from 'wagmi'

const  connectors = [
  injected({
    target: 'metaMask', 
  }),
] satisfies CreateConnectorFn[]

export const config = createConfig({
  chains: [sepolia],
  connectors: connectors,
  transports: {
    [sepolia.id]: http('https://ethereum-sepolia-rpc.publicnode.com'),
  },
})

declare module 'wagmi' {
  interface Register {
    config: typeof config
  }
}