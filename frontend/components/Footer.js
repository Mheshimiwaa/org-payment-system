import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand */}
        <div>
          <h3 className="text-2xl font-bold text-green-500 mb-3">OrgName</h3>
          <p className="text-sm text-stone-400 leading-relaxed">
            Building community, one member at a time. Join us and be part of something bigger.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-green-500 transition">Home</Link></li>
            <li><Link href="/events" className="hover:text-green-500 transition">Events</Link></li>
            <li><Link href="/merch" className="hover:text-green-500 transition">Shop</Link></li>
            <li><Link href="/membership" className="hover:text-green-500 transition">Membership</Link></li>
            <li><Link href="/donate" className="hover:text-green-500 transition">Donate</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <span>📧</span>
              <a href="mailto:info@orgname.com" className="hover:text-green-500 transition">
                greenmilele@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span>📞</span>
              <a href="tel:+254700000000" className="hover:text-green-500 transition">
                +254 718 173 902
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span>📍</span>
              <span>Nairobi, Kenya</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-800 px-4 py-4 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} GreenMilele. All rights reserved.
      </div>
    </footer>
  )
}