import { notFound } from 'next/navigation'
import Navbar from '@/app/components/Navbar'
import FoodDetailForm from './FoodDetailForm'
import Image from 'next/image'

async function getFood(id: string) {
  try {
    const res = await fetch(`http://localhost:3000/api/foods/${id}`, {
      cache: 'no-store'
    })
    
    console.log('Response status:', res.status)
    
    if (res.status === 404) {
      notFound()
    }
    
    if (!res.ok) {
      const errorData = await res.json()
      console.error('API Error:', errorData)
      throw new Error(`Failed to fetch food: ${errorData.error || 'Unknown error'}`)
    }
    
    return res.json()
    
  } catch (error) {
    console.error('Fetch error:', error)
    throw error
  }
}

export default async function FoodDetailPage({ 
  params 
}: { 
  params: Promise<{ id: string }>
}) {
  const resolvedParams = await params
  const food = await getFood(resolvedParams.id)

  return (
    <div>
      <Navbar />
      <div className="container mx-auto p-6 max-w-4xl">
        <h1 className="text-3xl font-bold mb-6">Detail Makanan</h1>
        
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          {food.imageUrl && (
            <div className="w-full h-64 overflow-hidden">
              <img
                src={food.imageUrl}
                alt={food.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <table className="w-full">
            <tbody>
              <tr className="border-b">
                <td className="px-6 py-4 font-semibold text-gray-700 bg-gray-50 w-1/3">
                  Nama Makanan
                </td>
                <td className="px-6 py-4 text-gray-900">
                  {food.name}
                </td>
              </tr>
              
              <tr className="border-b">
                <td className="px-6 py-4 font-semibold text-gray-700 bg-gray-50">
                  Tipe
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    food.type === 'uph' 
                      ? 'bg-blue-100 text-blue-600' 
                      : 'bg-green-100 text-green-600'
                  }`}>
                    {food.type.toUpperCase()}
                  </span>
                </td>
              </tr>

              <tr className="border-b">
                <td className="px-6 py-4 font-semibold text-gray-700 bg-gray-50">
                  Bahan-bahan
                </td>
                <td className="px-6 py-4 text-gray-900">
                  {food.ingredients}
                </td>
              </tr>

              <tr className="border-b">
                <td className="px-6 py-4 font-semibold text-gray-700 bg-gray-50 align-top">
                  Deskripsi
                </td>
                <td className="px-6 py-4 text-gray-900">
                  {food.description}
                </td>
              </tr>

              <tr className="border-b">
                <td className="px-6 py-4 font-semibold text-gray-700 bg-gray-50">
                  Dibuat
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {new Date(food.createdAt).toLocaleDateString('id-ID', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </td>
              </tr>

              <tr>
                <td className="px-6 py-4 font-semibold text-gray-700 bg-gray-50">
                  Terakhir Diupdate
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {new Date(food.updatedAt).toLocaleDateString('id-ID', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Edit Makanan</h2>
          <FoodDetailForm food={food} />
        </div>
      </div>
    </div>
  )
}