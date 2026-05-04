import { Metadata } from 'next'
import ConvertTool from './ConvertTool'

export const metadata: Metadata = {
  title: 'تحويل صيغ الصور أونلاين | PNG إلى JPG والعكس مجاناً',
  description: 'حوّل بين صيغ الصور JPG, PNG, WebP بسهولة وسرعة. أداة مجانية وآمنة تعمل على متصفحك دون رفع الملفات.',
  keywords: ['تحويل الصور', 'PNG إلى JPG', 'convert image format', 'تحويل WEBP', 'تغيير صيغة الصورة'],
  openGraph: {
    title: 'تحويل صيغ الصور أونلاين',
    description: 'حوّل بين JPG, PNG, WebP في ثوانٍ',
    type: 'website',
  },
}

const faqs = [
  { q: 'كيف أحول PNG إلى JPG؟', a: 'ارفع صورة PNG، اختر JPG من قائمة الصيغ، واضغط تحويل. الأداة ستحولها فوراً مع الحفاظ على الجودة.' },
  { q: 'هل يفقد التحويل الجودة؟', a: 'لا، يتم التحويل بأعلى جودة ممكنة. يمكنك ضبط نسبة الجودة إذا كانت النتيجة كبيرة الحجم.' },
  { q: 'ما الفرق بين PNG و JPG؟', a: 'PNG يدعم الشفافية وجودة عالية، بينما JPG أصغر حجماً ومناسب للصور الفوتوغرافية.' }
]

export default function ConvertPage() {
  return (
    <main className="max-w-4xl mx-auto p-6 space-y-10">
      <div className="text-center space-y-3">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">تحويل صيغ الصور أونلاين</h1>
        <p className="text-gray-600">حوّل بين JPG, PNG, WebP في ثوانٍ. مجاني، سريع، وآمن 100%.</p>
      </div>

      {/* Client Component */}
      <ConvertTool />

      {/* FAQ Section */}
      <section className="bg-white p-6 rounded-xl shadow space-y-4">
        <h2 className="text-xl font-bold text-gray-800">❓ الأسئلة الشائعة</h2>
        <script 
          type="application/ld+json" 
          dangerouslySetInnerHTML={{ 
            __html: JSON.stringify({ 
              "@context": "https://schema.org", 
              "@type": "FAQPage", 
              "mainEntity": faqs.map(f => ({ 
                "@type": "Question", 
                "name": f.q, 
                "acceptedAnswer": { "@type": "Answer", "text": f.a } 
              })) 
            }) 
          }} 
        />
        {faqs.map((f, i) => (
          <details key={i} className="border rounded-lg p-3 cursor-pointer hover:bg-gray-50">
            <summary className="font-bold text-gray-800">{f.q}</summary>
            <p className="mt-2 text-gray-600 text-sm">{f.a}</p>
          </details>
        ))}
      </section>

      <div className="h-24 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 border-2 border-dashed">📢 مساحة إعلانية</div>
    </main>
  )
}