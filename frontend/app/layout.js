import { ClerkProvider } from '@clerk/nextjs'
import { ConvexClientProvider } from '../components/ConvexClientProvider'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './globals.css'

export const metadata = {
  title: 'Organisation Portal',
  description: 'Membership, Events & Merchandise',
}

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>
          <ConvexClientProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </ConvexClientProvider>
        </body>
      </html>
    </ClerkProvider>
  )
}