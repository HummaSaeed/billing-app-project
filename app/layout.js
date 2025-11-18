import { Poppins } from 'next/font/google'
import 'bootstrap/dist/css/bootstrap.min.css'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import StickyBookButton from '@/components/StickyBookButton'
import BootstrapClient from '@/components/BootstrapClient'

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins'
})

export const metadata = {
  title: 'Healing Minds Therapy Clinic - Professional Mental Health Services',
  description: 'Expert therapy services for individuals, couples, families, and children. Licensed therapists, psychiatrists, and mental health professionals.',
  keywords: 'therapy, counseling, mental health, therapist, psychiatrist, couples therapy, child therapy',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <StickyBookButton />
        <BootstrapClient />
      </body>
    </html>
  )
}
