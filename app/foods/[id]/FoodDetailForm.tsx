'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Food {
  id: string
  name: string
  ingredients: string
  description: string
  type: 'uph' | 'fresh'
  imageUrl?: string
}

export default function FoodDetailForm({ food }: { food: Food }) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: food.name,
    ingredients: food.ingredients,
    description: food.description,
    type: food.type,
    imageUrl: food.imageUrl || ''
  })

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      const res = await fetch(`/api/update-food/${food.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (res.ok) {
        window.location.reload()
      } else {
        alert('Gagal mengupdate makanan')
      }
    } catch (error) {
      alert('Terjadi kesalahan')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async () => {
    if (confirm('Yakin ingin menghapus makanan ini?')) {
      setIsLoading(true)
      try {
        const res = await fetch(`/api/delete-food/${food.id}`, {
          method: 'DELETE'
        })

        if (res.ok) {
          router.push('/foods')
        } else {
          alert('Gagal menghapus makanan')
          setIsLoading(false)
        }
      } catch (error) {
        alert('Terjadi kesalahan')
        setIsLoading(false)
      }
    }
  }

  return (
    <form onSubmit={handleUpdate} className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Nama Makanan <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition outline-none text-gray-900"
          placeholder="Nama makanan"
          required
          disabled={isLoading}
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Bahan-bahan <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.ingredients}
          onChange={(e) => setFormData({...formData, ingredients: e.target.value})}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition outline-none text-gray-900"
          placeholder="Pisahkan dengan koma"
          required
          disabled={isLoading}
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Kategori <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className={`relative flex items-center justify-center px-4 py-3 border-2 rounded-lg cursor-pointer transition ${
            formData.type === 'uph'
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-300 hover:border-gray-400'
          }`}>
            <input
              type="radio"
              name="type"
              value="uph"
              checked={formData.type === 'uph'}
              onChange={(e) => setFormData({...formData, type: e.target.value as 'uph' | 'fresh'})}
              className="sr-only"
              disabled={isLoading}
            />
            <span className={`font-medium ${
              formData.type === 'uph' ? 'text-blue-700' : 'text-gray-700'
            }`}>
              UPH
            </span>
            {formData.type === 'uph' && (
              <span className="absolute top-2 right-2 text-blue-500">✓</span>
            )}
          </label>

          <label className={`relative flex items-center justify-center px-4 py-3 border-2 rounded-lg cursor-pointer transition ${
            formData.type === 'fresh'
              ? 'border-green-500 bg-green-50'
              : 'border-gray-300 hover:border-gray-400'
          }`}>
            <input
              type="radio"
              name="type"
              value="fresh"
              checked={formData.type === 'fresh'}
              onChange={(e) => setFormData({...formData, type: e.target.value as 'uph' | 'fresh'})}
              className="sr-only"
              disabled={isLoading}
            />
            <span className={`font-medium ${
              formData.type === 'fresh' ? 'text-green-700' : 'text-gray-700'
            }`}>
              Fresh
            </span>
            {formData.type === 'fresh' && (
              <span className="absolute top-2 right-2 text-green-500">✓</span>
            )}
          </label>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Deskripsi <span className="text-red-500">*</span>
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition outline-none resize-none text-gray-900"
          rows={4}
          placeholder="Deskripsikan makanan ini..."
          required
          disabled={isLoading}
        />
        <p className="mt-1 text-sm text-gray-500">
          {formData.description.length} karakter
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          URL Gambar
        </label>
        <input
          type="url"
          value={formData.imageUrl}
          onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition outline-none text-gray-900"
          placeholder="https://example.com/image.jpg"
          disabled={isLoading}
        />
        
        {formData.imageUrl && (
          <div className="mt-3">
            <p className="text-sm text-gray-600 mb-2">Preview:</p>
            <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={formData.imageUrl}
                alt="Preview"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23ddd" width="400" height="300"/%3E%3Ctext fill="%23999" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3EGambar tidak valid%3C/text%3E%3C/svg%3E'
                }}
              />
            </div>
          </div>
        )}
      </div>

      <div className="border-t pt-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            className="flex-1 px-6 py-3 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Menyimpan...
              </>
            ) : (
              '✓ Update Makanan'
            )}
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="flex-1 px-6 py-3 bg-red-500 text-white font-medium rounded-lg hover:bg-red-600 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            disabled={isLoading}
          >
            Hapus Makanan
          </button>
        </div>
      </div>
    </form>
  )
}