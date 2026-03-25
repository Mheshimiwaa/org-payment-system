import { SignUp } from '@clerk/nextjs'

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-stone-800">Join Our Community</h1>
          <p className="text-stone-500 mt-2">Create your account today</p>
        </div>
        <SignUp fallbackRedirectUrl="/dashboard" />
      </div>
    </div>
  )
}