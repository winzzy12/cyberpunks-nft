'use client'

import { Providers } from '@/lib/wagmi'

export default function RootProviders({
  children,
}: {
  children: React.ReactNode
}) {
  return <Providers>{children}</Providers>
}
