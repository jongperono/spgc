import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="bg-green-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold">
              South Pacific Golf Club
            </Link>
          </div>
          <div className="flex items-center space-x-8">
            <Link href="/" className="hover:text-green-200 transition-colors">
              Home
            </Link>
            <Link href="/about" className="hover:text-green-200 transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-green-200 transition-colors">
              Contact Us
            </Link>
            <Link 
              href="/login" 
              className="flex items-center gap-2 bg-white text-green-800 px-4 py-2 rounded-lg font-semibold hover:bg-green-50 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
              </svg>
              Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
