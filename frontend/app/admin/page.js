import Link from 'next/link'

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 py-12">

        <div className="mb-10">
          <h1 className="text-4xl font-extrabold text-stone-800">Admin Dashboard</h1>
          <p className="text-stone-500 mt-1">Manage your organisation from here</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <Link href="/admin/members" className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition group">
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-lg font-bold text-stone-800 group-hover:text-green-600 transition">All Members</h3>
            <p className="text-stone-500 text-sm mt-1">View and manage all registered users</p>
          </Link>

          <Link href="/admin/members?filter=paid" className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition group">
            <div className="text-4xl mb-4">✅</div>
            <h3 className="text-lg font-bold text-stone-800 group-hover:text-green-600 transition">Paid Members</h3>
            <p className="text-stone-500 text-sm mt-1">Members with active membership</p>
          </Link>

          <Link href="/admin/members?filter=pending" className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition group">
            <div className="text-4xl mb-4">⏳</div>
            <h3 className="text-lg font-bold text-stone-800 group-hover:text-green-600 transition">Pending Members</h3>
            <p className="text-stone-500 text-sm mt-1">Members with unpaid or expiring membership</p>
          </Link>

          <Link href="/admin/events" className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition group">
            <div className="text-4xl mb-4">📅</div>
            <h3 className="text-lg font-bold text-stone-800 group-hover:text-green-600 transition">Manage Events</h3>
            <p className="text-stone-500 text-sm mt-1">Create, edit and delete events</p>
          </Link>

          <Link href="/admin/merch" className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition group">
            <div className="text-4xl mb-4">🛍️</div>
            <h3 className="text-lg font-bold text-stone-800 group-hover:text-green-600 transition">Manage Merch</h3>
            <p className="text-stone-500 text-sm mt-1">Add, edit and remove merchandise</p>
          </Link>

          <Link href="/admin/email" className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition group">
            <div className="text-4xl mb-4">📧</div>
            <h3 className="text-lg font-bold text-stone-800 group-hover:text-green-600 transition">Email Members</h3>
            <p className="text-stone-500 text-sm mt-1">Send reminders and announcements</p>
          </Link>

        </div>
      </div>
    </div>
  )
}