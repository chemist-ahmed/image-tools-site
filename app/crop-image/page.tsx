import { Metadata } from 'next'
import CropTool from './CropTool'

export const metadata: Metadata = {
  title: 'قص الصور أونلاين مجاناً | أداة قص احترافية ودقيقة',
  description: 'اقص صورك بدقة مع أداة قص مجانية. ادعم نسب جاهزة (1:1, 16:9, 4:3) أو قص حر. سريع وآمن ولا يرفع ملفاتك.',
  keywords: ['قص الصور', 'crop image online', 'تقصيص الصور', 'أداة قص الصور', 'قص صورة مربعة'],
  openGraph: {
    title: 'قص الصور أونلاين مجاناً',
    description: 'أداة قص احترافية بنسب جاهزة وقص حر',
    type: 'website',
  },
}

const faqs = [
  { q: 'كيف أقص صورة بشكل مربع؟', a: 'اختر نسبة 1:1، ثم اسحب المقابض الزرقاء لتحديد المنطقة المطلوبة بدقة.' },
  { q: 'هل يمكنني قص الصورة بأبعاد مخصصة؟', a: 'نعم، اختر الوضع الحر (Free) واقص بأي أبعاد تناسبك.' },
  { q: 'هل يتم حفظ الجودة بعد القص؟', a: 'نعم، الصورة الناتجة تحافظ على نفس دقة ولون الصورة الأصلية.' }
]

export default function CropPage() {
  return (
    <main className="max-w-4xl mx-auto p-6 space-y-10">
      <div className="text-center space-y-3">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">قص الصور أونلاين مجاناً</h1>
        <p className="text-gray-600">أداة قص احترافية بنسب جاهزة وقص حر. دقيقة، سريعة، وآمنة 100%.</p>
      </div>

      {/* Client Component */}
      <CropTool />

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

      <div className="h-24 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 border-2 border-dashed"> مساحة إعلانية</div>
    </main>
  )
}