import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">

        <Link
          href="/"
          className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600"
        >
          MyStore
        </Link>

        <ul className="flex items-center gap-8 font-medium text-gray-600">
          <li>
            <Link href="/" className="transition hover:text-indigo-600">
              Home
            </Link>
          </li>
          <li>
            <Link href="/Products" className="transition hover:text-indigo-600">
              Products
            </Link>
          </li>
          <li>
            <Link href="/items" className="transition hover:text-indigo-600">
              Items
            </Link>
          </li>
          <li>
            <Link href="/About" className="transition hover:text-indigo-600">
              About
            </Link>
          </li>
          <li>
            <Link href="/login" className="px-4 py-2 text-indigo-600 bg-indigo-50 rounded-lg transition hover:bg-indigo-100">
              Login
            </Link>
          </li>
        </ul>

      </div>
    </nav>
  );
}
