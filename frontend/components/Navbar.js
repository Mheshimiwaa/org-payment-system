'use client'

import Link from 'next/link'
import { useState } from 'react'
import { SignedIn, SignedOut, UserButton } from '@clerk/nextjs'
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-green-600">
          GreenMilele
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-stone-600 hover:text-green-600 font-medium transition">
            Home
          </Link>
          <Link href="/events" className="text-stone-600 hover:text-green-600 font-medium transition">
            Events
          </Link>
          <Link href="/merch" className="text-stone-600 hover:text-green-600 font-medium transition">
            Shop
          </Link>
          <Link href="/donate" className="text-stone-600 hover:text-green-600 font-medium transition">
            Donate
          </Link>
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <SignedOut>
            <Link href="/login" className="text-stone-600 hover:text-green-600 font-medium transition">
              Login
            </Link>
            <Link href="/register" className="bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-700 transition font-medium">
              Join Us
            </Link>
          </SignedOut>
          <SignedIn>
            <Link href="/dashboard" className="text-stone-600 hover:text-green-600 font-medium transition">
              Dashboard
            </Link>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-stone-600"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 flex flex-col gap-4">
          <Link href="/" className="text-stone-600 hover:text-green-600 font-medium">Home</Link>
          <Link href="/events" className="text-stone-600 hover:text-green-600 font-medium">Events</Link>
          <Link href="/merch" className="text-stone-600 hover:text-green-600 font-medium">Shop</Link>
          <Link href="/donate" className="text-stone-600 hover:text-green-600 font-medium">Donate</Link>
          <SignedOut>
            <Link href="/login" className="text-stone-600 hover:text-green-600 font-medium">Login</Link>
            <Link href="/register" className="bg-green-600 text-white px-5 py-2 rounded-full text-center font-medium">Join Us</Link>
          </SignedOut>
          <SignedIn>
            <Link href="/dashboard" className="text-stone-600 hover:text-green-600 font-medium">Dashboard</Link>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
      )}
    </nav>
  )
}