'use client'
import { useState, useRef, useEffect, ChangeEvent } from 'react'
import imageCompression from 'browser-image-compression'

export default function ConvertTool() {
  const [file, setFile] = useState<File | null>(null)
  const [convertedUrl, setConvertedUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [format, setFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp'>('image/jpeg')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const originalUrlRef = useRef<string | null>(null)

  useEffect(() => () => {
    if (originalUrlRef.current) URL.revokeObjectURL(originalUrlRef.current)
    if (convertedUrl) URL.revokeObjectURL(convertedUrl)
  }, [convertedUrl])

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0])
      setConvertedUrl(null)
      if (originalUrlRef.current) URL.revokeObjectURL(originalUrlRef.current)
      originalUrlRef.current = URL.createObjectURL(e.target.files[0])
    }
  }

  const handleConvert = async () => {
    if (!file) return
    setLoading(true)
    try {
      const res = await imageCompression(file, { 
        maxSizeMB: 10, 
        maxWidthOrHeight: 1920, 
        useWebWorker: true, 
        fileType: format, 
        initialQuality: 1.0 
      })
      const url = URL.createObjectURL(res)
      setConvertedUrl(url)
    } catch { 
      alert('فشل التحويل. تأكد من صيغة الملف.') 
    } finally { 
      setLoading(false) 
    }
  }

  const download = () => {
    if (!convertedUrl || !file) return
    const a = document.createElement('a')
    a.href = convertedUrl
    a.download = `converted_${file.name.split('.')[0]}.${format.split('/')[1]}`
    a.click()
  }

  return (
    <section className="bg-white p-6 rounded-xl shadow-lg space-y-5">
      <input type="file" accept="image/*" onChange={handleFileChange} ref={fileInputRef} className="hidden" />
      <button onClick={() => fileInputRef.current?.click()} className="w-full py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium">
        {file ? `📁 ${file.name}` : '📤 اختر صورة للتحويل'}
      </button>

      <div className="space-y-1">
        <label className="text-sm font-medium text-gray-700">تحويل إلى:</label>
        <select value={format} onChange={e => setFormat(e.target.value as any)} className="w-full p-2 border rounded-lg">
          <option value="image/jpeg">JPEG</option>
          <option value="image/png">PNG</option>
          <option value="image/webp">WebP</option>
        </select>
      </div>

      <button onClick={handleConvert} disabled={!file || loading} className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 font-medium">
        {loading ? '⏳ جاري التحويل...' : '🔄 تحويل الصيغة'}
      </button>

      {convertedUrl && (
        <div className="space-y-4 border-t pt-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-500 mb-1">الأصلية ({file?.name.split('.').pop()?.toUpperCase()})</p>
              <img src={originalUrlRef.current || ''} alt="Original" className="w-full h-40 object-contain bg-gray-100 rounded-lg" />
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">بعد التحويل ({format.split('/')[1].toUpperCase()})</p>
              <img src={convertedUrl} alt="Converted" className="w-full h-40 object-contain bg-gray-100 rounded-lg" />
            </div>
          </div>
          <button onClick={download} className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">💾 تحميل الصورة الجديدة</button>
        </div>
      )}
    </section>
  )
}