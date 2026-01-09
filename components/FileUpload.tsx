'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Upload, AlertCircle, Loader2 } from 'lucide-react'

export default function FileUpload({ onUploadComplete }: {
  onUploadComplete: (url: string) => void
}) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)

  const checkBucketExists = async (): Promise<boolean> => {
    try {
      const { data, error } = await supabase.storage
        .from('attachments')
        .list('', { limit: 1 })
      
      if (error && error.message.includes('not found')) {
        return false
      }
      return true
    } catch {
      return false
    }
  }

  const uploadFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
  alert('Upload feature is temporarily disabled.')

    /*try {
      setUploading(true)
      setError(null)
      setProgress(0)
      
      if (!event.target.files || event.target.files.length === 0) {
        throw new Error('Please select a file to upload')
      }

      const file = event.target.files[0]
      
      // Validasi ukuran file (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        throw new Error('File size should be less than 10MB')
      }

      // Validasi tipe file
      const validTypes = [
        'image/jpeg',
        'image/png', 
        'image/gif',
        'image/webp',
        'video/mp4',
        'video/webm',
        'video/quicktime'
      ]
      
      if (!validTypes.includes(file.type)) {
        throw new Error('File type not supported. Use images (JPEG, PNG, GIF, WebP) or videos (MP4, WebM, MOV)')
      }

      // Cek apakah bucket exists
      const bucketExists = await checkBucketExists()
      if (!bucketExists) {
        throw new Error('Storage bucket not found. Please create bucket "attachments" in Supabase Storage.')
      }

      const fileExt = file.name.split('.').pop()
      const timestamp = Date.now()
      const randomString = Math.random().toString(36).substring(2, 15)
      const fileName = `${timestamp}_${randomString}.${fileExt}`
      const filePath = fileName

      // Simulasi progress
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(interval)
            return 90
          }
          return prev + 10
        })
      }, 200)

      // Upload file ke Supabase Storage
      const { data, error: uploadError } = await supabase.storage
        .from('attachments')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false,
          contentType: file.type
        })

      clearInterval(interval)
      setProgress(100)

      if (uploadError) {
        console.error('Upload error details:', uploadError)
        
        if (uploadError.message.includes('bucket')) {
          throw new Error('Storage bucket error. Please ensure bucket "attachments" exists and has proper permissions.')
        } else if (uploadError.message.includes('permission')) {
          throw new Error('Permission denied. Please check bucket policies in Supabase.')
        } else {
          throw uploadError
        }
      }

      // Dapatkan URL publik
      const { data: { publicUrl } } = supabase.storage
        .from('attachments')
        .getPublicUrl(filePath)

      onUploadComplete(publicUrl)
      
      // Reset progress setelah 1 detik
      setTimeout(() => setProgress(0), 1000)
      
    } catch (error) {
      console.error('Upload error:', error)
      setError(error instanceof Error ? error.message : 'Failed to upload file')
    } finally {
      setUploading(false)
    }*/
  }

  return (
    <div className="space-y-3">
      <div className="border-2 border-dashed border-[var(--input)] rounded-lg p-6 text-center hover:border-[var(--ring)] transition-colors">
        <input
          type="file"
          id="file-upload"
          onChange={uploadFile}
          disabled={uploading}
          className="hidden"
          accept=".jpg,.jpeg,.png,.gif,.webp,.mp4,.webm,.mov"
        />
        <label
          htmlFor="file-upload"
          className={`cursor-pointer flex flex-col items-center ${
            uploading ? 'opacity-70' : ''
          }`}
        >
          {uploading ? (
            <>
              <div className="relative w-12 h-12 mb-3">
                <Loader2 className="w-12 h-12 text-[var(--primary)] animate-spin" />
                {progress > 0 && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-medium text-[var(--primary)]">
                      {progress}%
                    </span>
                  </div>
                )}
              </div>
              <p className="text-[var(--foreground)]">Uploading...</p>
              {progress > 0 && (
                <div className="w-full max-w-xs mt-2">
                  <div className="h-2 bg-[var(--muted)] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[var(--primary)] transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="w-12 h-12 bg-[var(--primary)]/10 rounded-full flex items-center justify-center mb-3">
                <Upload className="w-6 h-6 text-[var(--primary)]" />
              </div>
              <p className="text-[var(--foreground)] font-medium">Click to upload</p>
              <p className="text-sm text-[var(--muted-foreground)] mt-1">
                Max 10MB • Images or videos
              </p>
            </>
          )}
        </label>
      </div>
      
      {error && (
        <div className="p-3 bg-[var(--destructive)]/10 border border-[var(--destructive)]/20 rounded-lg">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-[var(--destructive)] mt-0.5 flex-shrink-0" />
            <div className="space-y-2">
              <p className="text-sm text-[var(--destructive)] font-medium">
                Upload failed
              </p>
              <p className="text-sm text-[var(--destructive)]">{error}</p>
              
              {error.includes('bucket') && (
                <div className="mt-2 text-xs text-[var(--muted-foreground)] space-y-1">
                  <p className="font-medium">To fix this issue:</p>
                  <ol className="list-decimal list-inside pl-2 space-y-1">
                    <li>Go to Supabase Dashboard → Storage</li>
                    <li>Click "Create new bucket"</li>
                    <li>Name it <code className="bg-[var(--muted)] px-1 rounded">attachments</code></li>
                    <li>Set to <strong>Public</strong></li>
                    <li>Create bucket, then create policies for all operations</li>
                  </ol>
                  <div className="mt-2 p-2 bg-[var(--muted)] rounded text-[10px]">
                    <p className="font-medium">Or run this SQL in SQL Editor:</p>
                    <code className="block whitespace-pre-wrap mt-1">
{`-- Create policies for attachments bucket
CREATE POLICY "Allow public access"
ON storage.objects FOR ALL
USING (bucket_id = 'attachments');`}
                    </code>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}