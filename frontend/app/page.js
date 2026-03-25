import Link from 'next/link'

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-stone-900 text-white min-h-[90vh] flex items-center">
        <div className="absolute inset-0 bg-[url('/hero.jpg')] bg-cover bg-center opacity-40" />
        <div className="relative max-w-7xl mx-auto px-4 py-20">
          <p className="text-green-400 font-semibold text-lg mb-3 uppercase tracking-widest">
            Welcome to GreenMilele
          </p>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Small Effort.<br />
            <span className="text-green-400">Big Impact.</span>
          </h1>
          <p className="text-stone-300 text-xl max-w-xl mb-10">
            Join our community. Attend events, support our cause, and be part of something that matters.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/register" className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-bold text-lg transition">
              Become a Member
            </Link>
            <Link href="/donate" className="border-2 border-white hover:border-green-400 hover:text-green-400 text-white px-8 py-4 rounded-full font-bold text-lg transition">
              Donate Now
            </Link>
          </div>
        </div>
      </section>

      {/* Green Banner */}
      <section className="bg-green-600 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xl font-bold">
            We are a community-driven organisation making real change 🌱
          </p>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-4xl font-extrabold text-center text-stone-800 mb-4">
          What We Offer
        </h2>
        <p className="text-center text-stone-500 mb-12 text-lg">
          Everything you need to stay connected with our community
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition">
            <div className="text-5xl mb-4">🎟️</div>
            <h3 className="text-xl font-bold text-stone-800 mb-2">Membership</h3>
            <p className="text-stone-500 text-sm leading-relaxed">
              Join as a member and get access to exclusive events, resources and a thriving community.
            </p>
            <Link href="/membership" className="mt-6 inline-block bg-green-600 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-green-700 transition">
              Join Now
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition">
            <div className="text-5xl mb-4">📅</div>
            <h3 className="text-xl font-bold text-stone-800 mb-2">Events</h3>
            <p className="text-stone-500 text-sm leading-relaxed">
              Browse and book tickets for upcoming events. From workshops to networking nights.
            </p>
            <Link href="/events" className="mt-6 inline-block bg-green-600 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-green-700 transition">
              View Events
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition">
            <div className="text-5xl mb-4">🛍️</div>
            <h3 className="text-xl font-bold text-stone-800 mb-2">Merchandise</h3>
            <p className="text-stone-500 text-sm leading-relaxed">
              Show your support by rocking our official merch. Hoodies, tees, caps and more.
            </p>
            <Link href="/merch" className="mt-6 inline-block bg-green-600 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-green-700 transition">
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* About Strip */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="bg-green-100 rounded-3xl h-80 flex items-center justify-center">
            <span className="text-8xl">🌍</span>
          </div>
          <div>
            <p className="text-green-600 font-semibold uppercase tracking-widest mb-2">About Us</p>
            <h2 className="text-4xl font-extrabold text-stone-800 mb-4">
              Welcome to OrgName
            </h2>
            <p className="text-stone-500 leading-relaxed mb-4">
              We are a passionate community of individuals committed to making a difference. 
              Our organisation brings people together through events, initiatives and shared values.
            </p>
            <p className="text-stone-500 leading-relaxed mb-6">
              Whether you're a new member or a long-time supporter — there's a place for you here.
            </p>
            <Link href="/about" className="bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700 transition inline-block">
              More About Us 
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-green-600 text-white py-16 text-center">
        <h2 className="text-4xl font-extrabold mb-4">Ready to Make a Difference?</h2>
        <p className="text-green-100 text-lg mb-8">Join hundreds of members already part of our community</p>
        <Link href="/register" className="bg-white text-green-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition inline-block">
          Get Started Today
        </Link>
      </section>
    </div>
  )
}