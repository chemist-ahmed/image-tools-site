import type { Metadata } from 'next'
import { Cairo } from 'next/font/google'
import './globals.css'
import Link from 'next/link'

const cairo = Cairo({ subsets: ['arabic', 'latin'], weight: ['400', '600', '700', '800'] })

export const metadata: Metadata = {
  title: 'أدوات الصور المجانية | ضغط، تحويل، وقص أونلاين',
  description: 'مجموعة أدوات صور احترافية ومجانية تعمل على المتصفح دون رفع الملفات. سريع وآمن.',
  keywords: ['ضغط صور', 'تحويل صيغة', 'قص صور', 'أدوات ويب'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.className} bg-gray-50 text-gray-800 min-h-screen flex flex-col`}>
        
        {/* === شريط التنقل (Navbar) === */}
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between h-16">
              
              {/* الشعار */}
              <Link href="/" className="flex items-center gap-2 group">
                <div className="bg-blue-600 text-white p-1.5 rounded-lg group-hover:bg-blue-700 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="font-bold text-xl tracking-tight text-gray-900"> ادوات<span className="text-blue-600"> الصور</span></span>
              </Link>

              {/* الروابط */}
              <div className="flex items-center gap-1 sm:gap-2">
                <NavLink href="/compress-image" icon="🗜️" label="ضغط" />
                <NavLink href="/convert-image" icon="🔄" label="تحويل" />
                <NavLink href="/crop-image" icon="️" label="قص" />
                
                <Link href="/" className="mr-2 hidden sm:flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-100 text-gray-500 transition" title="الرئيسية">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                </Link>
              </div>

            </div>
          </div>
        </nav>

        {/* المحتوى الرئيسي */}
        <main className="flex-grow max-w-6xl mx-auto w-full px-4 sm:px-6 py-8">
          {children}
        </main>

        {/* الفوتر */}
        <footer className="bg-white border-t border-gray-200 mt-auto">
          <div className="max-w-6xl mx-auto px-4 py-6 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>© {new Date().getFullYear()} أدوات صور. جميع الحقوق محفوظة.</p>
            <div className="flex gap-4">
              <Link href="/" className="hover:text-blue-600 transition">الرئيسية</Link>
              <span className="text-gray-300">|</span>
              <a href="#" className="hover:text-blue-600 transition">سياسة الخصوصية</a>
              <span className="text-gray-300">|</span>
              <a href="#" className="hover:text-blue-600 transition">اتصل بنا</a>
            </div>
          </div>
        </footer>

      </body>
    </html>
  )
}

// ✅ مكون الروابط (تم تكبير الخط هنا)
function NavLink({ href, icon, label }: { href: string, icon: string, label: string }) {
  return (
    <Link 
      href={href} 
      // التغيير: text-base (حجم 16px) + font-semibold (خط أعرض وأوضح)
      className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-base font-semibold text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition duration-200"
    >
      <span className="text-lg">{icon}</span>
      <span className="hidden sm:inline">{label}</span>
    </Link>
  )
}