import { Check, Link2 } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Button } from '@/components/ui'

const COPIED_RESET_MS = 2000

export const ShareLinkButton = ({label = 'Share link'}) => {
  const [isCopied, setIsCopied] = useState(false)

  useEffect(() => {
    if (!isCopied) return

    const timeout = setTimeout(() => setIsCopied(false), COPIED_RESET_MS)

    return () => clearTimeout(timeout)
  }, [isCopied])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(window.location.href)
    setIsCopied(true)
  }

  return (
    <Button
      variant='glass'
      onClick={handleCopy}
    >
      {isCopied ? <Check className='size-4' /> : <Link2 className='size-4' />}
      {isCopied ? 'Copied' : label}
    </Button>
  )
}
