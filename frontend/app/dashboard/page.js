import { SignedIn, SignedOut, RedirectToSignIn, UserButton } from '@clerk/nextjs'
import Link from 'next/link'

export default function Dashboard() {
  return (
    <>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
      <SignedIn>
        <div className="min-h-screen bg-stone-50">
          <div className="max-w-7xl mx-auto px-4 py-12">
            
            {/* Header */}
            <div className="mb-10">
              <h1 className="text-4xl font-extrabold text-stone-800">My Dashboard</h1>
              <p className="text-stone-500 mt-1">Welcome back! Here's everything in one place.</p>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <Link href="/membership" className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition group">
                <div className="text-4xl mb-4">🎟️</div>
                <h3 className="text-lg font-bold text-stone-800 group-hover:text-green-600 transition">Membership</h3>
                <p className="text-stone-500 text-sm mt-1">View or renew your membership</p>
              </Link>

              <Link href="/events" className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition group">
                <div className="text-4xl mb-4">📅</div>
                <h3 className="text-lg font-bold text-stone-800 group-hover:text-green-600 transition">Events</h3>
                <p className="text-stone-500 text-sm mt-1">Browse and book event tickets</p>
              </Link>

              <Link href="/merch" className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition group">
                <div className="text-4xl mb-4">🛍️</div>
                <h3 className="text-lg font-bold text-stone-800 group-hover:text-green-600 transition">Merch</h3>
                <p className="text-stone-500 text-sm mt-1">Shop our official merchandise</p>
              </Link>

              <Link href="/donate" className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition group">
                <div className="text-4xl mb-4">💚</div>
                <h3 className="text-lg font-bold text-stone-800 group-hover:text-green-600 transition">Donate</h3>
                <p className="text-stone-500 text-sm mt-1">Support our cause</p>
              </Link>

            </div>

            {/* Membership Status */}
            <div className="mt-10 bg-white rounded-2xl shadow-md p-8">
              <h2 className="text-xl font-bold text-stone-800 mb-4">Membership Status</h2>
              <div className="flex items-center gap-4">
                <span className="bg-yellow-100 text-yellow-700 px-4 py-1 rounded-full text-sm font-semibold">
                  ⏳ Not Active
                </span>
                <p className="text-stone-500 text-sm">You don't have an active membership yet.</p>
              </div>
              <Link href="/membership" className="mt-4 inline-block bg-green-600 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-green-700 transition">
                Activate Membership →
              </Link>
            </div>

          </div>
        </div>
      </SignedIn>
    </>
  )
}