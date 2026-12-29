import { Link } from '@inertiajs/react';
import { FaCopy } from "react-icons/fa6";
import {LiaEdit, LiaTrashAlt} from "react-icons/lia";
import { useI18n } from "~/utils/useI18n";
import { edit_admin_image_path, admin_image_path } from "~/routes.js";

export default function ImagesGrid({ images }) {
  const { t } = useI18n();

  const copyToClipboard = (url) => {
    navigator.clipboard.writeText(url);
    // Tutaj można dodać toast z powiadomieniem
  };

  return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
        {images.map((image) => (
            <div key={image.id} className="group relative bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">

              {/* Preview Kontener */}
              <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                {image.thumb_url ? (
                    <img
                        src={image.thumb_url}
                        alt={image.alt_text}
                        className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
                    />
                ) : (
                    <div className="text-gray-400 text-xs">No preview</div>
                )}

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button
                      onClick={() => copyToClipboard(image.original_url)}
                      className="p-2 bg-white rounded-full text-gray-700 hover:text-blue-600"
                      title={t('images.index.copy_link')}
                      aria-label={t('images.index.copy_link')}
                  >
                    <FaCopy size={24} />
                  </button>
                  <Link
                      href={edit_admin_image_path(image.id)}
                      className="p-2 bg-white rounded-full text-gray-700 hover:text-amber-600"
                      title={t('images.edit.title')}
                      aria-label={t('images.edit.title')}
                  >
                    <LiaEdit size={24} />
                  </Link>
                </div>
              </div>

              <div className="p-3 bg-white">
                <p className="text-sm font-medium text-gray-900 truncate" title={image.name}>
                  {image.name}
                </p>
                <div className="flex justify-between items-center mt-1">
              <span className="text-[10px] text-gray-500 uppercase tracking-tighter">
                {image.metadata?.width}x{image.metadata?.height} px
              </span>
                  <span className="text-[10px] text-gray-400 italic">
                    {image.metadata?.content_type?.split('/')[1]}
                  </span>
                </div>
              </div>

              <Link
                  href={admin_image_path(image.id)}
                  method="delete"
                  as="button"
                  confirm={t('common.are_you_sure')}
                  className="absolute top-1 right-1 p-1.5 bg-red-500/80 text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                  title={t('images.index.delete')}
                  aria-label={t('images.index.delete')}
              >
                <LiaTrashAlt size={24} />
              </Link>
            </div>
        ))}
      </div>
  );
}