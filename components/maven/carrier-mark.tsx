import Image from 'next/image'
import type { Carrier } from '@/lib/carriers'

export function CarrierMark({ carrier, className = '' }: { carrier: Carrier; className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-chip ring-1 ring-border ${
        carrier.wordmark ? 'aspect-[2.6/1] px-3' : 'aspect-square p-2'
      } ${className}`}
    >
      <Image
        src={carrier.logo}
        alt={carrier.wordmark ? carrier.name : ''}
        width={carrier.wordmark ? 80 : 32}
        height={32}
        className="h-full w-auto object-contain"
        unoptimized
      />
    </span>
  )
}
