import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'أدوات الصور المجانية | ضغط، تحويل، وقص الصور أونلاين',
  description: 'مجموعة أدوات مجانية وآمنة للتعامل مع الصور: ضغط الحجم، تحويل الصيغ، وقص الصور بدقة. لا يحتاج تسجيل ويعمل على جهازك مباشرة.',
  keywords: ['أدوات صور مجانية', 'ضغط صور أونلاين', 'تحويل صيغ الصور', 'قص الصور', 'image tools online', 'أدوات ويب مجانية'],
}

export default function HomePage() {
  const tools = [
    {
      href: '/compress-image',
      icon: '️',
      title: 'ضغط الصور',
      desc: 'قلل حجم الصور حتى 90% مع الحفاظ على الجودة. مثالي للويب والواتساب.',
      color: 'bg-blue-50 hover:bg-blue-100 border-blue-200'
    },
    {
      href: '/convert-image',
      icon: '🔄',
      title: 'تحويل الصيغ',
      desc: 'حوّل بين JPG, PNG, WebP بسهولة وسرعة دون فقدان البيانات.',
      color: 'bg-purple-50 hover:bg-purple-100 border-purple-200'
    },
    {
      href: '/crop-image',
      icon: '✂️',
      title: 'قص الصور',
      desc: 'اقص صورك بدقة مع مقابض احترافية ونسب جاهزة (1:1, 16:9, 4:3).',
      color: 'bg-green-50 hover:bg-green-100 border-green-200'
    }
  ]

  return (
    <main className="max-w-5xl mx-auto p-6 space-y-12">
      {/* Hero */}
      <section className="text-center space-y-6 py-10">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
          أدوات صور مجانية، سريعة، وآمنة 100%
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          اضغط، حوّل، واقص صورك أونلاين بدون رفعها لأي سيرفر. 
          جميع العمليات تتم على متصفحك لحماية خصوصيتك.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link href="/compress-image" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium">
            جرب ضغط الصور
          </Link>
          <Link href="/crop-image" className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium">
            جرب قص الصور
          </Link>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="grid md:grid-cols-3 gap-6">
        {tools.map((tool) => (
          <Link 
            key={tool.href} 
            href={tool.href}
            className={`p-6 rounded-xl border transition-all duration-200 shadow-sm hover:shadow-md flex flex-col items-center text-center space-y-3 ${tool.color}`}
          >
            <span className="text-4xl">{tool.icon}</span>
            <h2 className="text-xl font-bold text-gray-800">{tool.title}</h2>
            <p className="text-gray-600 text-sm leading-relaxed">{tool.desc}</p>
            <span className="text-blue-600 font-medium text-sm mt-2">ابدأ الآن ←</span>
          </Link>
        ))}
      </section>

      {/* Trust Signals */}
      <section className="bg-gray-50 p-8 rounded-xl text-center space-y-4">
        <h3 className="text-lg font-bold text-gray-800">لماذا تثق بأدواتنا؟</h3>
        <div className="grid md:grid-cols-3 gap-6 text-gray-700">
          <div>🔒 <strong>خصوصية تامة:</strong> صورك لا تُرفع لأي سيرفر</div>
          <div> <strong>سرعة فائقة:</strong> معالجة فورية على جهازك</div>
          <div>🆓 <strong>مجاني للأبد:</strong> لا إعلانات مزعجة ولا اشتراكات</div>
        </div>
      </section>

      {/* SEO Text (مخفي للزائر، مرئي لمحركات البحث) */}
      <article className="prose prose-gray max-w-none text-gray-600 leading-relaxed">
        <h2 className="text-2xl font-bold text-gray-800">مجموعة أدوات صور متكاملة للمصممين والمستخدمين العاديين</h2>
        <p>
          سواء كنت مصمم جرافيك، صاحب متجر إلكتروني، أو مستخدم عادي يحتاج لتحسين صوره، توفر لك منصتنا حلولاً سريعة ومجانية لضغط حجم الصور، تحويل صيغها بين JPG وPNG وWebP، وقصها بدقة عالية. جميع الأدوات تعمل بتقنية المعالجة المحلية (Client-Side) مما يضمن عدم تسرب بياناتك أو صورك لأي طرف ثالث.
        </p>
      </article>

      <footer className="text-center text-gray-500 text-sm py-6 border-t">
        © {new Date().getFullYear()} جميع الحقوق محفوظة | أدوات صور مجانية وآمنة
      </footer>
    </main>
  )
}