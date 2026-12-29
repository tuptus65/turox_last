import {Head, Link, useForm} from '@inertiajs/react'
import AdminLayout from '~/layouts/AdminLayout'
import { useI18n } from "~/utils/useI18n"
import Form from './form'
import {admin_folders_path, admin_folder_path} from "~/routes"
import {LiaArrowLeftSolid} from "react-icons/lia"

export default function Edit({ folder, folder_options=[] }) {
  const { t } = useI18n()
  const {data, setData, post, processing, errors} = useForm({
    folder: {
      name: folder.name,
      parent_id: folder.parent_id,
      is_public: folder.is_public,
    }
  });

  const submit = (e) => {
    e.preventDefault();

    post(admin_folders_path(), {
      onFinish: () => {},
    });
  };


  return (
      <AdminLayout>
        <Head title={t('folders.new.title')} />

        <div className="mx-auto md:w-2/3 w-full px-8 pt-8">
          <div className="flex justify-between items-center shadow shadow-lg rounded-md p-4 mb-4">
            <h1 className="font-bold text-4xl">{t('folders.new.title')}</h1>
            <Link
                href={admin_folder_path(folder.id || 'uncategorized')}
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
