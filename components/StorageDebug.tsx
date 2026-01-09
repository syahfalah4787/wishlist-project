'use client'

import { useState, useEffect } from 'react'
import { supabase, checkStorageConnection } from '@/lib/supabase'
import { CheckCircle, XCircle, AlertTriangle, RefreshCw } from 'lucide-react'

export default function StorageDebug() {
  const [status, setStatus] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [showDetails, setShowDetails] = useState(false)

  const checkStatus = async () => {
    setLoading(true)
    const result = await checkStorageConnection()
    setStatus(result)
    setLoading(false)
  }

  useEffect(() => {
    checkStatus()
  }, [])

  if (!status) return null

  return (
    <div className="fixed bottom-4 right-4 bg-[var(--card)] border border-[var(--border)] rounded-lg shadow-lg p-4 max-w-xs z-50">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold text-[var(--card-foreground)] text-sm">
          Storage Status
        </h4>
        <div className="flex items-center gap-2">
          <button
            onClick={checkStatus}
            disabled={loading}
            className="p-1 hover:bg-[var(--accent)] rounded"
            title="Refresh"
          >
            <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          >
            {showDetails ? 'Hide' : 'Details'}
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {status.connected ? (
          <>
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span className="text-sm text-green-600">Storage connected</span>
          </>
        ) : (
          <>
            <XCircle className="w-4 h-4 text-red-500" />
            <span className="text-sm text-red-600">Storage error</span>
          </>
        )}
      </div>

      {showDetails && (
        <div className="mt-3 pt-3 border-t border-[var(--border)] space-y-2">
          <div className="text-xs">
            <p className="text-[var(--muted-foreground)]">Bucket: <code className="ml-1">attachments</code></p>
            <p className="text-[var(--muted-foreground)] mt-1">
              Status: {status.bucketExists ? 'Exists ✓' : 'Not found ✗'}
            </p>
          </div>
          
          {!status.bucketExists && (
            <div className="p-2 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded text-xs">
              <div className="flex items-start gap-1 mb-1">
                <AlertTriangle className="w-3 h-3 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                <p className="text-amber-700 dark:text-amber-300 font-medium">
                  Bucket not found
                </p>
              </div>
              <p className="text-amber-600 dark:text-amber-400 mt-1">
                Create bucket "attachments" in Supabase Storage
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}