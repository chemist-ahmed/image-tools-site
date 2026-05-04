import { Metadata } from 'next'
import CompressTool from './CompressTool'

export const metadata: Metadata = {
  title: 'ضغط الصور أونلاين مجاناً | تقليل الحجم دون فقدان الجودة',
  description: 'أداة ضغط صور احترافية ومجانية. قلل حجم الصور حتى 90% مع الحفاظ على الجودة. آمن 100% ولا يرفع ملفاتك لأي سيرفر.',
  keywords: ['ضغط صور', 'تقليل حجم الصورة', 'compress image online', 'ضغط صور للواتساب', 'تصغير حجم الصور'],
  openGraph: {
    title: 'ضغط الصور أونلاين مجاناً',
    description: 'قلل حجم صورك حتى 90% مع الحفاظ على الجودة',
    type: 'website',
  },
}

const faqs = [
  { q: 'هل يمكنني ضغط الصور دون فقدان الجودة؟', a: 'نعم، الأداة تحافظ على التفاصيل المرئية. يمكنك ضبط الجودة من 10% إلى 95% حسب احتياجك.' },
  { q: 'هل البيانات آمنة؟', a: 'بالتأكيد! جميع العمليات تتم داخل متصفحك (Client-Side). لا تُرفع صورك لأي سيرفر خارجي.' },
  { q: 'ما الصيغ المدعومة؟', a: 'JPEG, PNG, WebP. يمكنك التحويل والضغط في نفس الوقت.' }
]

export default function CompressPage() {
  return (
    <main className="max-w-4xl mx-auto p-6 space-y-10">
      <div className="text-center space-y-3">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">ضغط الصور أونلاين مجاناً</h1>
        <p className="text-gray-600">قلل حجم صورك حتى 90% مع الحفاظ على الجودة. سريع، آمن، ويعمل على جهازك مباشرة.</p>
      </div>

      {/* Client Component */}
      <CompressTool />

      {/* FAQ Section with Schema */}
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