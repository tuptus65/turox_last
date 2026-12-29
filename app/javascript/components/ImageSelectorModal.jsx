import { useState, useEffect } from 'react'
import axios from 'axios'
import { admin_images_path } from "@/routes.js"

export default function ImageSelectorModal({ folderId, onClose, onSelect, initialData }) {
  const [images, setImages] = useState([])
  const [selectedImage, setSelectedImage] = useState(null)
  const [alignment, setAlignment] = useState('full')

  useEffect(() => {
    // Pobieramy obrazki dla danego folderu
    axios.get(admin_images_path({format: 'json', folder_id: folderId})).then(res => {
      setImages(res.data.images)
      if (initialData?.url) {
        const found = res.data.images.find(img => img.original_url === initialData.url)
        if (found) setSelectedImage(found)
        setAlignment(initialData.alignment)
      }
    })
  }, [folderId, initialData])

  return (
      <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl">
          <header className="p-4 border-b flex justify-between items-center">
            <h3 className="font-bold text-lg">Wybierz obrazek z folderu</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-black text-2xl">&times;</button>
          </header>

          <div className="flex-1 overflow-y-auto p-6 grid grid-cols-4 gap-4">
            {images.map(img => (
                <div
                    key={img.id}
                    onClick={() => setSelectedImage(img)}
                    className={`cursor-pointer rounded-lg border-2 p-1 transition-all ${
                        selectedImage?.id === img.id ? 'border-indigo-600 ring-2 ring-indigo-100' : 'border-transparent hover:border-gray-200'
                    }`}
                >
                  <img src={img.thumb_url} className="w-full aspect-square object-cover rounded" alt={img.alt_text} />
                  <p className="text-[10px] mt-1 truncate">{img.name}</p>
                </div>
            ))}
          </div>

          <footer className="p-4 border-t bg-gray-50 flex flex-wrap justify-between items-center gap-4">
            <div className="flex gap-2 bg-white p-1 rounded-lg border">
              <AlignOption current={alignment} value="left" label="Lewo" set={setAlignment} />
              <AlignOption current={alignment} value="full" label="Środek" set={setAlignment} />
              <AlignOption current={alignment} value="right" label="Prawo" set={setAlignment} />
            </div>

            <div className="flex gap-3">
              <button onClick={onClose} className="px-4 py-2 text-sm text-gray-600">Anuluj</button>
              <button
                  disabled={!selectedImage}
                  onClick={() => onSelect({
                    url: selectedImage.original_url,
                    alt: selectedImage.alt_text,
                    alignment
                  })}
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg disabled:opacity-50"
              >
                Wstaw obrazek
              </button>
            </div>
          </footer>
        </div>
      </div>
  )
}

function AlignOption({current, value, label, set}) {
  return (
      <button
          type="button"
          onClick={() => set(value)}
          className={`px-3 py-1 text-xs rounded ${current === value ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
      >
        {label}
      </button>
  )
}