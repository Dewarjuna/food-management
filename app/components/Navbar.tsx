import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/foods" className="text-2xl font-bold">
          FoodApp-dibimbing
        </Link>
        <Link
          href="/foods/create"
          className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-gray-100"
        >
          + Buat Makanan
        </Link>
      </div>
    </nav>
  )
}