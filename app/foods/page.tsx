import Link from 'next/link'
import Navbar from '../components/Navbar'
import Image from 'next/image'

// Type definition
interface Food {
  id: string
  name: string
  ingredients: string
  description: string
  type: 'uph' | 'fresh'
  imageUrl?: string
  createdAt: string
  updatedAt: string
}

async function getFoods() {
  const res = await fetch('http://localhost:3000/api/foods', {
    cache: 'no-store'
  })
  
  if (!res.ok) {
    throw new Error('Failed to fetch foods')
  }
  
  return res.json()
}

export default async function FoodsPage({
  searchParams,
}: {
  searchParams: { page?: string }
}) {
  const foods: Food[] = await getFoods()
  
  // Pagination dan itungannya
  const currentPage = Number(searchParams.page) || 1
  const itemsPerPage = 5
  const totalPages = Math.ceil(foods.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedFoods = foods.slice(startIndex, endIndex)
  
  // number page
  const getPageNumbers = () => {
    const pages = []
    const showPages = 5
    
    let startPage = Math.max(1, currentPage - Math.floor(showPages / 2))
    const endPage = Math.min(totalPages, startPage + showPages - 1)
    
    if (endPage - startPage + 1 < showPages) {
      startPage = Math.max(1, endPage - showPages + 1)
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i)
    }
    
    return pages
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto p-4 md:p-6">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Daftar Makanan</h1>
            <p className="text-gray-600 text-sm mt-1">Total: {foods.length} makanan</p>
          </div>
          <Link 
            href="/foods/create"
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition text-center"
          >
            + Tambah Makanan
          </Link>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    No
                  </th>
                  <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Gambar
                  </th>
                  <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nama
                  </th>
                  <th className="hidden md:table-cell px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Bahan
                  </th>
                  <th className="px-3 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tipe
                  </th>
                  <th className="hidden lg:table-cell px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Deskripsi
                  </th>
                  <th className="px-3 md:px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paginatedFoods.map((food, index) => (
                  <tr key={food.id} className="hover:bg-gray-50 transition">
                    <td className="px-3 md:px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                      {startIndex + index + 1}
                    </td>
                    <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                      {food.imageUrl ? (
                        <Image
                          src={food.imageUrl}
                          alt={food.name}
                          className="h-12 w-12 md:h-16 md:w-16 rounded-lg object-cover shadow"
                        />
                      ) : (
                        <div className="h-12 w-12 md:h-16 md:w-16 bg-gray-200 rounded-lg flex items-center justify-center">
                          <span className="text-gray-400 text-xs">No Img</span>
                        </div>
                      )}
                    </td>
                    <td className="px-3 md:px-6 py-4">
                      <div className="text-sm font-semibold text-gray-900">
                        {food.name}
                      </div>
                      <div className="md:hidden text-xs text-gray-500 mt-1">
                        {food.ingredients}
                      </div>
                    </td>
                    <td className="hidden md:table-cell px-6 py-4 text-sm text-gray-600">
                      {food.ingredients}
                    </td>
                    <td className="px-3 md:px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 md:px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        food.type === 'uph' 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {food.type.toUpperCase()}
                      </span>
                    </td>
                    <td className="hidden lg:table-cell px-6 py-4 text-sm text-gray-500 max-w-xs">
                      <p className="line-clamp-2">{food.description}</p>
                    </td>
                    <td className="px-3 md:px-6 py-4 whitespace-nowrap text-center">
                      <Link
                        href={`/foods/${food.id}`}
                        className="inline-block bg-blue-500 text-white px-3 md:px-4 py-1 md:py-2 rounded hover:bg-blue-600 transition text-xs md:text-sm font-medium"
                      >
                        Detail
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {foods.length === 0 && (
            <div className="text-center py-12 px-4">
              <div className="text-4xl md:text-6xl mb-4">🍽️</div>
              <h3 className="text-lg md:text-xl font-bold text-gray-700 mb-2">
                Belum Ada Makanan
              </h3>
              <p className="text-gray-500 mb-6 text-sm md:text-base">
                Mulai tambahkan makanan pertama Anda
              </p>
              <Link 
                href="/foods/create"
                className="inline-block bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition"
              >
                + Tambah Makanan
              </Link>
            </div>
          )}

          {foods.length > 0 && (
            <div className="bg-gray-50 px-4 py-3 border-t border-gray-200">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-sm text-gray-700">
                  Menampilkan{' '}
                  <span className="font-medium">{startIndex + 1}</span>
                  {' '}-{' '}
                  <span className="font-medium">
                    {Math.min(endIndex, foods.length)}
                  </span>
                  {' '}dari{' '}
                  <span className="font-medium">{foods.length}</span>
                  {' '}data
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/foods?page=${currentPage - 1}`}
                    className={`px-3 py-1 rounded border text-sm font-medium transition ${
                      currentPage === 1
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed pointer-events-none'
                        : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-300'
                    }`}
                  >
                    ← Prev
                  </Link>

                  <div className="hidden md:flex items-center gap-1">
                    {getPageNumbers()[0] > 1 && (
                      <>
                        <Link
                          href="/foods?page=1"
                          className="px-3 py-1 rounded border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 text-sm"
                        >
                          1
                        </Link>
                        {getPageNumbers()[0] > 2 && (
                          <span className="px-2 text-gray-500">...</span>
                        )}
                      </>
                    )}

                    {getPageNumbers().map((page) => (
                      <Link
                        key={page}
                        href={`/foods?page=${page}`}
                        className={`px-3 py-1 rounded text-sm font-medium transition ${
                          currentPage === page
                            ? 'bg-blue-500 text-white'
                            : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {page}
                      </Link>
                    ))}

                    {getPageNumbers()[getPageNumbers().length - 1] < totalPages && (
                      <>
                        {getPageNumbers()[getPageNumbers().length - 1] < totalPages - 1 && (
                          <span className="px-2 text-gray-500">...</span>
                        )}
                        <Link
                          href={`/foods?page=${totalPages}`}
                          className="px-3 py-1 rounded border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 text-sm"
                        >
                          {totalPages}
                        </Link>
                      </>
                    )}
                  </div>

                  {/* Mobile */}
                  <div className="md:hidden px-3 py-1 bg-blue-500 text-white rounded text-sm font-medium">
                    {currentPage} / {totalPages}
                  </div>

                  <Link
                    href={`/foods?page=${currentPage + 1}`}
                    className={`px-3 py-1 rounded border text-sm font-medium transition ${
                      currentPage === totalPages
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed pointer-events-none'
                        : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-300'
                    }`}
                  >
                    Next →
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}