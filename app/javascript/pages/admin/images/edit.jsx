import {Head, Link, useForm} from '@inertiajs/react'
import AdminLayout from '~/layouts/AdminLayout'
import { useI18n } from "~/utils/useI18n"
import Form from './form'
import {admin_image_path, admin_folder_path} from "~/routes"
import {LiaArrowLeftSolid} from "react-icons/lia"

export default function Edit({ image, folder_options=[] }) {
  const { t } = useI18n()
  const {data, setData, put, processing, errors} = useForm({
    image: {
      name: image.name,
      alt_text: image.alt_text,
      folder_id: image.folder_id,
      file: null,
      thumb_url: image.thumb_url,
    }
  });

  const submit = (e) => {
    e.preventDefault();
    const formData = { ...data.image }
    if (!(formData.file instanceof File)) {
      delete formData.file;
    }
    put(admin_image_path(image), {
      onFinish: () => {},
    });
  };


  return (
      <AdminLayout>
        <Head title={t('images.edit.title')} />

        <div className="mx-auto md:w-2/3 w-full px-8 pt-8">
          <div className="flex justify-between items-center shadow shadow-lg rounded-md p-4 mb-4">
            <h1 className="font-bold text-4xl">{t('images.edit.title')}</h1>
            <Link
                href={image.folder_id ? admin_folder_path(image.folder_id) : admin_folder_path('uncategorized')}
                className="ml-2 rounded-lg py-3 px-5 bg-gray-200 inline-block font-medium hover:bg-gray-300 border-gray-200 hover:border-gray-300"
            >
              <LiaArrowLeftSolid className="inline"/> {t('common.List')}
            </Link>
          </div>

          <Form
              data={data}
              setData={setData}
              processing={processing}
              errors={errors}
              submit={submit}
              folder_options={folder_options}
          />
        </div>
      </AdminLayout>
  )
}
