'use client'

import { useState } from 'react'
import { useMutation } from 'convex/react'
import { api } from '../convex/_generated/api'

export default function ImageUpload({ onUploadComplete, label }) {
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState(null)
  const generateUploadUrl = useMutation(api.storage.generateUploadUrl)

  const handleUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    // Show preview immediately
    setPreview(URL.createObjectURL(file))
    setUploading(true)

    try {
      // Step 1 — get upload URL from Convex
      const uploadUrl = await generateUploadUrl()

      // Step 2 — upload the file directly to Convex Storage
      const result = await fetch(uploadUrl, {
        method: 'POST',
        headers: { 'Content-Type': file.type },
        body: file,
      })

      const { storageId } = await result.json()

      // Step 3 — pass storageId back to parent component
      onUploadComplete(storageId)
    } catch (error) {
      console.error('Upload failed:', error)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="w-full">
      <label className="block text-sm font-semibold text-stone-700 mb-2">
        {label || 'Upload Image'}
      </label>

      <div className="border-2 border-dashed border-stone-300 rounded-2xl p-6 text-center hover:border-green-500 transition">
        <input
          type="file"
          accept="image/*"
          onChange={handleUpload}
          className="hidden"
          id="image-upload"
        />
        <label htmlFor="image-upload" className="cursor-pointer">
          {preview ? (
            <img
              src={preview}
              alt="Preview"
              className="mx-auto max-h-48 rounded-xl object-cover"
            />
          ) : (
            <div>
              <p className="text-stone-500 text-sm">Click to upload an image</p>
              <p className="text-stone-400 text-xs mt-1">PNG, JPG, WEBP up to 10MB</p>
            </div>
          )}
        </label>

        {uploading && (
          <p className="text-green-600 text-sm mt-3 font-medium">Uploading...</p>
        )}
      </div>
    </div>
  )
}