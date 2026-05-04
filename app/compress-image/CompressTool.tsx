'use client'
import { useState, useRef, useEffect, ChangeEvent } from 'react'
import imageCompression from 'browser-image-compression'

export default function CompressTool() {
  const [file, setFile] = useState<File | null>(null)
  const [compressedUrl, setCompressedUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [originalSize, setOriginalSize] = useState(0)
  const [compressedSize, setCompressedSize] = useState(0)
  const [format, setFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp'>('image/jpeg')
  const [quality, setQuality] = useState(0.8)
  const [targetKB, setTargetKB] = useState<number | ''>('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const originalUrlRef = useRef<string | null>(null)

  useEffect(() => () => {
    if (originalUrlRef.current) URL.revokeObjectURL(originalUrlRef.current)
    if (compressedUrl) URL.revokeObjectURL(compressedUrl)
  }, [compressedUrl])

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0])
      setOriginalSize(e.target.files[0].size)
      setCompressedUrl(null)
      if (originalUrlRef.current) URL.revokeObjectURL(originalUrlRef.current)
      originalUrlRef.current = URL.createObjectURL(e.target.files[0])
    }
  }

  const handleCompress = async () => {
    if (!file) return
    setLoading(true)
    try {
      let result: Blob
      if (targetKB && targetKB > 0) {
        let low = 0.1, high = 0.95, best = 0.8
        for (let i = 0; i < 6; i++) {
          const mid = (low + high) / 2
          const res = await imageCompression(file, { 
            maxSizeMB: 10, 
            maxWidthOrHeight: 1920, 
            useWebWorker: true, 
            fileType: format, 
            initialQuality: mid 
          })
          if (res.size <= targetKB * 1024) { 
            best = mid; low = mid + 0.05 
          } else { 
            high = mid - 0.05 
          }
        }
        result = await imageCompression(file, { 
          maxSizeMB: 10, 
          maxWidthOrHeight: 1920, 
          useWebWorker: true, 
          fileType: format, 
          initialQuality: best 
        })
      } else {
        result = await imageCompression(file, { 
          maxSizeMB: 1, 
          maxWidthOrHeight: 1920, 
          useWebWorker: true, 
          fileType: format, 
          initialQuality: quality 
        })
      }
      const url = URL.createObjectURL(result)
      setCompressedUrl(url)
      setCompressedSize(result.size)
    } catch { 
      alert('حدث خطأ أثناء المعالجة.') 
    } finally { 
      setLoading(false) 
    }
  }

  const formatSize = (b: number) => 
    b < 1024 ? `${b} B` : b < 1048576 ? `${(b/1024).toFixed(2)} KB` : `${(b/1048576).toFixed(2)} MB`

  const download = () => {
    if (!compressedUrl || !file) return
    const a = document.createElement('a')
    a.href = compressedUrl
    a.download = `compressed_${file.name.split('.')[0]}.${format.split('/')[1]}`
    a.click()
  }

  return (
    <section className="bg-white p-6 rounded-xl shadow-lg space-y-5">
      <input type="file" accept="image/*" onChange={handleFileChange} ref={fileInputRef} className="hidden" />
      <button onClick={() => fileInputRef.current?.click()} className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
        {file ? `📁 ${file.name}` : '📤 اختر صورة للضغط'}
      </button>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">صيغة الإخراج:</label>
          <select value={format} onChange={e => setFormat(e.target.value as any)} className="w-full p-2 border rounded-lg">
            <option value="image/jpeg">JPEG</option>
            <option value="image/png">PNG</option>
            <option value="image/webp">WebP</option>
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">الحجم المستهدف (KB) - اختياري:</label>
          <input type="number" placeholder="مثال: 200" value={targetKB} onChange={e => setTargetKB(e.target.value ? Number(e.target.value) : '')} className="w-full p-2 border rounded-lg" />
        </div>
      </div>

      {!targetKB && (
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">الجودة: {Math.round(quality * 100)}%</label>
          <input type="range" min="0.1" max="0.95" step="0.05" value={quality} onChange={e => setQuality(parseFloat(e.target.value))} className="w-full" />
        </div>
      )}

      <button onClick={handleCompress} disabled={!file || loading} className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 font-medium">
        {loading ? '⏳ جاري الضغط...' : '🚀 ضغط الصورة'}
      </button>

      {compressedUrl && (
        <div className="space-y-4 border-t pt-4">
          <div className="flex justify-between text-sm bg-gray-50 p-3 rounded-lg">
            <span>الأصلي: <b>{formatSize(originalSize)}</b></span>
            <span>بعد الضغط: <b>{formatSize(compressedSize)}</b></span>
            <span className="text-green-600 font-bold">توفير: {((1 - compressedSize / originalSize) * 100).toFixed(1)}%</span>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div><p className="text-xs text-gray-500 mb-1">الأصلية</p><img src={originalUrlRef.current || ''} alt="Original" className="w-full h-40 object-contain bg-gray-100 rounded-lg" /></div>
            <div><p className="text-xs text-gray-500 mb-1">المضغوطة</p><img src={compressedUrl} alt="Compressed" className="w-full h-40 object-contain bg-gray-100 rounded-lg" /></div>
          </div>
          <button onClick={download} className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">💾 تحميل</button>
        </div>
      )}
    </section>
  )
}