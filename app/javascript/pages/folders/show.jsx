import { Head, Link } from '@inertiajs/react'
import AppLayout from '~/layouts/AppLayout'
import Folder from './folder'

export default function Show({ folder, flash }) {
  return (
    <AppLayout>
      <Head title={folder.name} />

      <div className="mx-auto md:max-w-7xl w-full md:px-8 pt-8">
        <div className="mx-auto">
          {flash.notice && (
            <p className="py-2 px-3 bg-green-50 mb-5 text-green-500 font-medium rounded-lg inline-block">
              {flash.notice}
            </p>
          )}
          <Folder folder={folder} />
        </div>
      </div>
    </AppLayout>
  )
}
