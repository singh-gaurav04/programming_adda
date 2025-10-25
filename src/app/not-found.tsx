import Link from 'next/link'
 
export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-amber-900 via-gray-900 to-black text-white">
      <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
      <p className="text-lg">Website is under development. Please check back later.</p>
      <Link href="/" className="text-blue-500 hover:text-blue-700">Return Home</Link>
      
    </div>
  )
}