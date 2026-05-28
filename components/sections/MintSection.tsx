'use client'

import { useState, useEffect } from 'react'
import { useAccount, useChainId, useSwitchChain, useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { base, polygon, sepolia } from 'wagmi/chains'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, Loader2, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { MINT_CONFIG, MINT_ABI } from '@/lib/constants'

const SUPPORTED_CHAINS = [base, polygon, sepolia]

// Replace with your actual contract address
const CONTRACT_ADDRESS = (process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000') as `0x${string}`

export default function MintSection() {
  const { isConnected, address } = useAccount()
  const chainId = useChainId()
  const { switchChain } = useSwitchChain()
  const [quantity, setQuantity] = useState(1)
  const [mintStatus, setMintStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [txHash, setTxHash] = useState('')

  const isOnSupportedChain = SUPPORTED_CHAINS.some(chain => chain.id === chainId)

  // Read contract data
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

  // Write contract
  const { writeContract, data: hash, isPending, error: writeError } = useWriteContract()

  // Wait for transaction
  const { isLoading: isConfirming, isSuccess, isError } = useWaitForTransactionReceipt({
    hash,
  })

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
              {/* Network Warning */}
              {!isOnSupportedChain && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-danger-500/10 border border-danger-500/20 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-danger-400" />
                    <div>
                      <p className="text-sm font-medium text-danger-400">Wrong Network</p>
                      <p className="text-xs text-gray-400">Please switch to Base, Polygon, or Sepolia</p>
                    </div>
                  </div>
                  <Button onClick={handleSwitchChain} size="sm" variant="danger">
                    Switch
                  </Button>
                </motion.div>
              )}

              {/* Mint Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/[0.02]">
                  <p className="text-xs text-gray-500 mb-1">Mint Price</p>
                  <p className="text-xl font-bold text-white">{mintPrice.toFixed(2)} ETH</p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.02]">
                  <p className="text-xs text-gray-500 mb-1">Remaining</p>
                  <p className="text-xl font-bold text-white">{remainingSupply.toLocaleString()}</p>
                </div>
              </div>

              {/* Quantity Selector */}
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Quantity (max {MINT_CONFIG.maxPerWallet})</label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 rounded-xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-white hover:bg-white/[0.1] transition-colors"
                    disabled={quantity <= 1 || isPending || isConfirming}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <div className="flex-1 text-center">
                    <p className="text-3xl font-bold text-white">{quantity}</p>
                  </div>
                  <button
                    onClick={() => setQuantity(Math.min(MINT_CONFIG.maxPerWallet, quantity + 1))}
                    className="w-12 h-12 rounded-xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-white hover:bg-white/[0.1] transition-colors"
                    disabled={quantity >= MINT_CONFIG.maxPerWallet || isPending || isConfirming}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Total Price */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 border border-white/[0.06]">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Total Price</span>
                  <span className="text-2xl font-bold bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">{totalPrice.toFixed(2)} ETH</span>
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
                      <CheckCircle className="w-5 h-5 text-success-400" />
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
                      <AlertCircle className="w-5 h-5 text-danger-400" />
                      <div>
                        <p className="text-sm font-medium text-danger-400">Transaction Failed</p>
                        <p className="text-xs text-gray-400 mt-1">Please try again or check your wallet</p>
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
