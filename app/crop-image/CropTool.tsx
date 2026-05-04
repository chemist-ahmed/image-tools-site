'use client'
import { useState, useRef, useEffect, useCallback, ChangeEvent } from 'react'

interface CropBox { x: number; y: number; w: number; h: number; }
type Handle = 'nw' | 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w' | null

export default function CropTool() {
  const [file, setFile] = useState<File | null>(null)
  const [croppedUrl, setCroppedUrl] = useState<string | null>(null)
  const [showModal, setShowModal] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const originalUrlRef = useRef<string | null>(null)

  useEffect(() => () => {
    if (originalUrlRef.current) URL.revokeObjectURL(originalUrlRef.current)
    if (croppedUrl) URL.revokeObjectURL(croppedUrl)
  }, [croppedUrl])

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0])
      setCroppedUrl(null)
      if (originalUrlRef.current) URL.revokeObjectURL(originalUrlRef.current)
      originalUrlRef.current = URL.createObjectURL(e.target.files[0])
      setShowModal(false)
    }
  }

  const applyCrop = (box: CropBox, origW: number, origH: number, cW: number, cH: number) => {
    if (!originalUrlRef.current || !file) return
    const sx = origW / cW, sy = origH / cH
    const x = Math.max(0, box.x * sx), y = Math.max(0, box.y * sy)
    const w = Math.min(origW - x, box.w * sx), h = Math.min(origH - y, box.h * sy)
    
    const cvs = document.createElement('canvas')
    cvs.width = w; cvs.height = h
    const ctx = cvs.getContext('2d')
    if (!ctx) return
    
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      ctx.drawImage(img, x, y, w, h, 0, 0, w, h)
      cvs.toBlob(blob => {
        if (blob) {
          const url = URL.createObjectURL(blob)
          setCroppedUrl(url)
          setShowModal(false)
        }
      }, file.type)
    }
    img.src = originalUrlRef.current
  }

  const download = () => {
    if (!croppedUrl || !file) return
    const a = document.createElement('a')
    a.href = croppedUrl
    a.download = `cropped_${file.name.split('.')[0]}.${file.name.split('.').pop()}`
    a.click()
  }

  return (
    <>
      <section className="bg-white p-6 rounded-xl shadow-lg space-y-5">
        <input type="file" accept="image/*" onChange={handleFileChange} ref={fileInputRef} className="hidden" />
        <button onClick={() => fileInputRef.current?.click()} className="w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium">
          {file ? `📁 ${file.name}` : '📤 اختر صورة للقص'}
        </button>

        <button 
          onClick={() => {
            console.log('Opening modal, file:', file, 'url:', originalUrlRef.current)
            setShowModal(true)
          }} 
          disabled={!file} 
          className="w-full py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 font-medium"
        >
          ✂️ فتح أداة القص
        </button>

        {croppedUrl && (
          <div className="space-y-4 border-t pt-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">الأصلية</p>
                <img src={originalUrlRef.current || ''} alt="Original" className="w-full h-40 object-contain bg-gray-100 rounded-lg" />
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">المقصوصة</p>
                <img src={croppedUrl} alt="Cropped" className="w-full h-40 object-contain bg-gray-100 rounded-lg" />
              </div>
            </div>
            <button onClick={download} className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">💾 تحميل الصورة المقصوصة</button>
          </div>
        )}
      </section>

      {/* Crop Modal - Rendered conditionally */}
      {showModal && originalUrlRef.current && (
        <CropModal 
          imageUrl={originalUrlRef.current} 
          onApply={applyCrop} 
          onClose={() => {
            console.log('Closing modal')
            setShowModal(false)
          }} 
        />
      )}
    </>
  )
}

// ========== Crop Modal Component ==========
function CropModal({ imageUrl, onApply, onClose }: { 
  imageUrl: string, 
  onApply: (box: CropBox, ow: number, oh: number, cw: number, ch: number) => void, 
  onClose: () => void 
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imgRef = useRef<HTMLImageElement | null>(null)
  const [box, setBox] = useState<CropBox>({ x: 50, y: 50, w: 200, h: 150 })
  const [active, setActive] = useState<Handle>(null)
  const [start, setStart] = useState<{x: number, y: number, box: CropBox} | null>(null)
  const [dims, setDims] = useState({ w: 0, h: 0 })

  useEffect(() => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      imgRef.current = img
      let w = img.width, h = img.height
      const maxW = 800, maxH = 600
      if (w > maxW) { h *= maxW / w; w = maxW }
      if (h > maxH) { w *= maxH / h; h = maxH }
      setDims({ w, h })
      setBox({ x: w * 0.15, y: h * 0.15, w: w * 0.7, h: h * 0.7 })
    }
    img.src = imageUrl
  }, [imageUrl])

  useEffect(() => {
    const c = canvasRef.current, ctx = c?.getContext('2d')
    if (!c || !ctx || dims.w === 0) return
    ctx.clearRect(0, 0, c.width, c.height)
    if (imgRef.current) ctx.drawImage(imgRef.current, 0, 0, c.width, c.height)
    ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(0, 0, c.width, c.height)
    ctx.clearRect(box.x, box.y, box.w, box.h)
    if (imgRef.current) ctx.drawImage(imgRef.current, box.x, box.y, box.w, box.h, box.x, box.y, box.w, box.h)
    ctx.strokeStyle = '#3B82F6'; ctx.lineWidth = 2; ctx.strokeRect(box.x, box.y, box.w, box.h)
    
    const handles = [
      { x: box.x, y: box.y }, { x: box.x + box.w/2, y: box.y }, { x: box.x + box.w, y: box.y },
      { x: box.x + box.w, y: box.y + box.h/2 }, { x: box.x + box.w, y: box.y + box.h },
      { x: box.x + box.w/2, y: box.y + box.h }, { x: box.x, y: box.y + box.h }, { x: box.x, y: box.y + box.h/2 }
    ]
    handles.forEach(h => {
      ctx.beginPath(); ctx.arc(h.x+1, h.y+1, 6, 0, Math.PI*2); ctx.fillStyle='rgba(0,0,0,0.3)'; ctx.fill()
      ctx.beginPath(); ctx.arc(h.x, h.y, 6, 0, Math.PI*2); ctx.fillStyle='#fff'; ctx.fill()
      ctx.strokeStyle='#3B82F6'; ctx.lineWidth=2; ctx.stroke()
    })
  }, [box, dims])

  const getHandle = (mx: number, my: number): Handle => {
    const th = 15
    const hs = [
      { t: 'nw' as Handle, x: box.x, y: box.y }, { t: 'n' as Handle, x: box.x + box.w/2, y: box.y },
      { t: 'ne' as Handle, x: box.x + box.w, y: box.y }, { t: 'e' as Handle, x: box.x + box.w, y: box.y + box.h/2 },
      { t: 'se' as Handle, x: box.x + box.w, y: box.y + box.h }, { t: 's' as Handle, x: box.x + box.w/2, y: box.y + box.h },
      { t: 'sw' as Handle, x: box.x, y: box.y + box.h }, { t: 'w' as Handle, x: box.x, y: box.y + box.h/2 }
    ]
    for (const h of hs) if (Math.hypot(mx - h.x, my - h.y) < th) return h.t
    return null
  }

  const down = (e: React.MouseEvent) => {
    const c = canvasRef.current; if (!c) return
    const r = c.getBoundingClientRect(), sx = c.width / r.width, sy = c.height / r.height
    const mx = (e.clientX - r.left) * sx, my = (e.clientY - r.top) * sy
    const h = getHandle(mx, my)
    if (h) { setActive(h); setStart({ x: mx, y: my, box: { ...box } }) }
  }

  const move = (e: React.MouseEvent) => {
    if (!active || !start) return
    const c = canvasRef.current; if (!c) return
    const r = c.getBoundingClientRect(), sx = c.width / r.width, sy = c.height / r.height
    const mx = (e.clientX - r.left) * sx, my = (e.clientY - r.top) * sy
    let dx = mx - start.x, dy = my - start.y, nb = { ...start.box }
    switch (active) {
      case 'se': nb.w += dx; nb.h += dy; break
      case 'sw': nb.x += dx; nb.w -= dx; nb.h += dy; break
      case 'ne': nb.w += dx; nb.y += dy; nb.h -= dy; break
      case 'nw': nb.x += dx; nb.w -= dx; nb.y += dy; nb.h -= dy; break
      case 'e': nb.w += dx; break
      case 'w': nb.x += dx; nb.w -= dx; break
      case 'n': nb.y += dy; nb.h -= dy; break
      case 's': nb.h += dy; break
    }
    nb.x = Math.max(0, nb.x); nb.y = Math.max(0, nb.y)
    nb.w = Math.min(c.width - nb.x, Math.max(20, nb.w))
    nb.h = Math.min(c.height - nb.y, Math.max(20, nb.h))
    setBox(nb)
  }

  const up = () => { setActive(null); setStart(null) }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold">✂️ قص الصورة (اسحب المقابض)</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
        </div>
        <div className="border rounded-lg overflow-hidden bg-gray-100 mb-4" style={{ maxHeight: '70vh' }}>
          <canvas 
            ref={canvasRef} 
            width={dims.w} 
            height={dims.h} 
            className={`w-full h-auto block ${active ? 'cursor-crosshair' : 'cursor-default'}`} 
            onMouseDown={down} 
            onMouseMove={move} 
            onMouseUp={up} 
            onMouseLeave={up} 
          />
        </div>
        <p className="text-xs text-gray-500 mb-2 text-left">الحجم: {Math.round(box.w)} × {Math.round(box.h)} بكسل</p>
        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">إلغاء</button>
          <button onClick={() => onApply(box, imgRef.current?.naturalWidth || 0, imgRef.current?.naturalHeight || 0, dims.w, dims.h)} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">تطبيق القص</button>
        </div>
      </div>
    </div>
  )
}