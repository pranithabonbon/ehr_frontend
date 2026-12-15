export function hasWalletProvider() {
  return typeof window !== 'undefined' && Boolean(window.ethereum)
}

export async function connectWallet() {
  if (!hasWalletProvider()) {
    throw new Error('MetaMask was not detected. Install the extension or continue in demo mode.')
  }
  const { BrowserProvider } = await import('ethers')
  const provider = new BrowserProvider(window.ethereum)
  const accounts = await provider.send('eth_requestAccounts', [])
  if (!accounts[0]) throw new Error('No wallet account was selected.')
  return accounts[0]
}

export function shortenAddress(address) {
  return address ? `${address.slice(0, 6)}...${address.slice(-4)}` : ''
}
