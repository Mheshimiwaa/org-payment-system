import Link from 'next/link'

export default function About() {
  return (
    <div>

      {/* Hero */}
      <section className="bg-green-600 text-white py-20 text-center">
        <p className="uppercase tracking-widest text-green-200 mb-2 font-semibold">Who We Are</p>
        <h1 className="text-5xl font-extrabold mb-4">About OrgName</h1>
        <p className="text-green-100 text-xl max-w-2xl mx-auto">
          A passionate community built on purpose, driven by impact.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="bg-green-50 rounded-3xl p-10">
            <h2 className="text-2xl font-extrabold text-stone-800 mb-3">Our Mission</h2>
            <p className="text-stone-500 leading-relaxed">
              To empower individuals and build a thriving community through 
              meaningful events, initiatives and shared values. We exist to 
              make a real difference — one member at a time.
            </p>
          </div>

          <div className="bg-stone-50 rounded-3xl p-10">
            <h2 className="text-2xl font-extrabold text-stone-800 mb-3">Our Vision</h2>
            <p className="text-stone-500 leading-relaxed">
              A world where every person has access to a supportive community 
              that uplifts, inspires and creates lasting positive change in 
              society and beyond.
            </p>
          </div>

        </div>
      </section>

      {/* Achievements */}
      <section className="bg-stone-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-green-400 uppercase tracking-widest font-semibold text-center mb-2">
            Our Impact
          </p>
          <h2 className="text-4xl font-extrabold text-center mb-12">
            What We Have Achieved
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            
            <div>
              <p className="text-5xl font-extrabold text-green-400">500+</p>
              <p className="text-stone-300 mt-2">Active Members</p>
            </div>
            <div>
              <p className="text-5xl font-extrabold text-green-400">50+</p>
              <p className="text-stone-300 mt-2">Events Hosted</p>
            </div>
            <div>
              <p className="text-5xl font-extrabold text-green-400">10+</p>
              <p className="text-stone-300 mt-2">Years Running</p>
            </div>
            <div>
              <p className="text-5xl font-extrabold text-green-400">20+</p>
              <p className="text-stone-300 mt-2">Community Projects</p>
            </div>

          </div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <p className="text-green-600 uppercase tracking-widest font-semibold text-center mb-2">
          What We Stand For
        </p>
        <h2 className="text-4xl font-extrabold text-center text-stone-800 mb-12">
          Our Core Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-stone-800 mb-2">Community</h3>
            <p className="text-stone-500 text-sm leading-relaxed">
              We believe in the power of people coming together with a shared purpose.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-stone-800 mb-2">Innovation</h3>
            <p className="text-stone-500 text-sm leading-relaxed">
              We constantly evolve, finding new ways to serve our members better.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl transition">
            <h3 className="text-xl font-bold text-stone-800 mb-2">Integrity</h3>
            <p className="text-stone-500 text-sm leading-relaxed">
              We operate with honesty, transparency and accountability at all times.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-green-600 text-white py-16 text-center">
        <h2 className="text-4xl font-extrabold mb-4">Be Part of Our Story</h2>
        <p className="text-green-100 text-lg mb-8">
          Join our growing community and help us write the next chapter
        </p>
        <Link href="/register" className="bg-white text-green-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition inline-block">
          Join Us Today
        </Link>
      </section>

    </div>
  )
}