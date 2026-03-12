'use client'

import React, { useEffect } from 'react'

const AboutErrorPage = ({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) => {
  useEffect(() => {
    console.log('Caught error:', error)
  }, [error])

  return (
    <div className="p-4">
      <h2 className="text-red-500 mb-4">Something went wrong!</h2>
      <button className="btn btn-primary" onClick={reset}>
        Reset
      </button>
    </div>
  )
}

export default AboutErrorPage