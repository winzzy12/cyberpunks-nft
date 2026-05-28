'use client'

import { useState, useEffect } from 'react'
import { useAccount, useChainId, useSwitchChain, useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { base, polygon, sepolia } from 'wagmi/chains'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, Loader2, CheckCircle, AlertCircle, AlertTriangle, ExternalLink, Wallet } from 'lucide-react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { cn } from '@/lib/utils'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { MINT_CONFIG, MINT_ABI } from '@/lib/constants'

const SUPPORTED_CHAINS = [base, polygon, sepolia]

const CONTRACT_ADDRESS = (process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000') as `0x${string}`

export default function MintSection() {
  const { isConnected, address, connector } = useAccount()
  const chainId = useChainId()
  const { switchChain } = useSwitchChain()
  const [quantity, setQuantity] = useState(1)
  const [mintStatus, setMintStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [txHash, setTxHash] = useState('')

  const isOnSupportedChain = SUPPORTED_CHAINS.some(chain => chain.id === chainId)
  const currentChain = SUPPORTED_CHAINS.find(chain => chain.id === chainId)

  const { data: totalSupply, refetch: refetchTotalSupply } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: MINT_ABI,
    functionName: 'totalSupply',
  })

  const { data: maxSupply } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: MINT_ABI,
    functionName: 'maxSupply',
  })

  const { data: mintPriceWei } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: MINT_ABI,
    functionName: 'mintPrice',
  })

  const { writeContract, data: hash, isPending, error: writeError } = useWriteContract()
  const { isLoading: isConfirming, isSuccess, isError } = useWaitForTransactionReceipt({ hash })

  const currentSupply = totalSupply ? Number(totalSupply) : MINT_CONFIG.currentSupply
  const maxSupplyNum = maxSupply ? Number(maxSupply) : MINT_CONFIG.maxSupply
  const mintPrice = mintPriceWei ? Number(mintPriceWei) / 1e18 : parseFloat(MINT_CONFIG.price)
  const remainingSupply = maxSupplyNum - currentSupply
  const totalPrice = mintPrice * quantity

  useEffect(() => {
    if (isSuccess) {
      setMintStatus('success')
      setTxHash(hash || '')
      refetchTotalSupply()
      setTimeout(() => {
        setMintStatus('idle')
        setQuantity(1)
      }, 5000)
    }
    if (isError) {
      setMintStatus('error')
      setTimeout(() => setMintStatus('idle'), 5000)
    }
  }, [isSuccess, isError, hash, refetchTotalSupply])

  const handleMint = () => {
    if (!isConnected || !isOnSupportedChain || remainingSupply === 0) return
    setMintStatus('idle')
    writeContract({
      address: CONTRACT_ADDRESS,
      abi: MINT_ABI,
      functionName: 'mint',
      args: [BigInt(quantity)],
      value: BigInt(Math.floor(totalPrice * 1e18)),
    })
  }

  const handleSwitchChain = () => switchChain({ chainId: base.id })

  return (
    <section className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-neon-blue/10 border border-neon-blue/20 text-neon-blue text-xs font-semibold uppercase tracking-wider mb-4">
            Mint Live
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Mint Your <span className="bg-gradient-to-r from-neon-blue via-accent-500 to-neon-purple bg-clip-text text-transparent">CyberPunk</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Connect your wallet and mint your unique CyberPunk NFT.
            Each NFT grants access to exclusive utilities and DAO membership.
          </p>
        </motion.div>

        <div className="max-w-md mx-auto">
          <Card variant="neon" className="relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-neon-blue/10 rounded-full blur-[100px]" />

            <div className="relative space-y-6">
              {/* Wallet Connection Status */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center",
                      isConnected ? "bg-success-500/10" : "bg-gray-500/10"
                    )}>
                      <Wallet className={cn(
                        "w-5 h-5",
                        isConnected ? "text-success-400" : "text-gray-500"
                      )} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">
                        {isConnected ? 'Wallet Connected' : 'Wallet Not Connected'}
                      </p>
                      <p className="text-xs text-gray-500">
                        {isConnected 
                          ? `${address?.slice(0, 6)}...${address?.slice(-4)}`
                          : 'Connect to start minting'
                        }
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {isConnected && (
                      <Badge variant={isOnSupportedChain ? 'success' : 'danger'} size="sm">
                        {currentChain?.name || 'Unsupported'}
                      </Badge>
                    )}
                    <div className="[&>button]:!bg-white/[0.06] [&>button]:!border-white/[0.08] [&>button]:!text-white [&>button]:!px-4 [&>button]:!py-2 [&>button]:!rounded-xl [&>button]:!text-sm [&>button]:!font-medium [&>button]:!transition-all [&>button]:!hover:bg-white/[0.1]">
                      <ConnectButton />
                    </div>
                  </div>
                </div>
              </div>

              {/* Network Warning */}
              <AnimatePresence>
                {isConnected && !isOnSupportedChain && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                    exit={{ opacity: 0, y: -10, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 rounded-xl bg-danger-500/10 border border-danger-500/20 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <AlertTriangle className="w-5 h-5 text-danger-400 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-danger-400">Wrong Network</p>
                          <p className="text-xs text-gray-400">Please switch to Base, Polygon, or Sepolia</p>
                        </div>
                      </div>
                      <Button onClick={handleSwitchChain} size="sm" variant="danger">
                        Switch
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Mint Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <p className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Mint Price</p>
                  <p className="text-xl font-bold text-white">{mintPrice.toFixed(2)} ETH</p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <p className="text-xs text-gray-500 mb-1 uppercase tracking-wider">Remaining</p>
                  <p className="text-xl font-bold text-white">{remainingSupply.toLocaleString()}</p>
                </div>
              </div>

              {/* Quantity Selector */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm text-gray-400">Quantity</label>
                  <span className="text-xs text-gray-500">Max {MINT_CONFIG.maxPerWallet} per wallet</span>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 rounded-xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-white hover:bg-white/[0.1] hover:border-white/[0.12] transition-all active:scale-95"
                    disabled={quantity <= 1 || isPending || isConfirming}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <div className="flex-1 text-center">
                    <p className="text-3xl font-bold text-white">{quantity}</p>
                  </div>
                  <button
                    onClick={() => setQuantity(Math.min(MINT_CONFIG.maxPerWallet, quantity + 1))}
                    className="w-12 h-12 rounded-xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-white hover:bg-white/[0.1] hover:border-white/[0.12] transition-all active:scale-95"
                    disabled={quantity >= MINT_CONFIG.maxPerWallet || isPending || isConfirming}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Total Price */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 border border-white/[0.06]">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">Total Price</span>
                  <span className="text-2xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
                    {totalPrice.toFixed(2)} ETH
                  </span>
                </div>
              </div>

              {/* Mint Button */}
              <Button
                onClick={handleMint}
                disabled={!isConnected || !isOnSupportedChain || isPending || isConfirming || remainingSupply === 0}
                isLoading={isPending || isConfirming}
                variant="neon"
                size="lg"
                className="w-full"
              >
                {isConnected ? (
                  isOnSupportedChain ? (
                    remainingSupply === 0 ? 'Sold Out' : `Mint ${quantity} NFT${quantity > 1 ? 's' : ''}`
                  ) : 'Switch Network'
                ) : 'Connect Wallet to Mint'}
              </Button>

              {/* Transaction Status */}
              <AnimatePresence>
                {mintStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 rounded-xl bg-success-500/10 border border-success-500/20"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-success-400 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-success-400">Mint Successful!</p>
                        {txHash && (
                          <a
                            href={`https://etherscan.io/tx/${txHash}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-gray-400 hover:text-white flex items-center gap-1 mt-1"
                          >
                            View on Etherscan
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {mintStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 rounded-xl bg-danger-500/10 border border-danger-500/20"
                  >
                    <div className="flex items-center gap-3">
                      <AlertCircle className="w-5 h-5 text-danger-400 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-danger-400">Transaction Failed</p>
                        <p className="text-xs text-gray-400 mt-1">{writeError?.message || 'Please try again or check your wallet'}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Supply Progress */}
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-400">Total Supply</span>
                  <span className="text-white font-medium">
                    {currentSupply.toLocaleString()} / {maxSupplyNum.toLocaleString()}
                  </span>
                </div>
                <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(currentSupply / maxSupplyNum) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-neon-blue to-neon-purple rounded-full"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2 text-center">
                  {remainingSupply.toLocaleString()} remaining
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
