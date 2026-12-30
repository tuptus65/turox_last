import { Head, Link, usePage } from '@inertiajs/react'
import Contact from './contact'

export default function Show({ contact }) {
  const { flash } = usePage()

  return (
    <>
      <Head title={`Contact #${contact.id}`} />

      <div className="mx-auto md:w-2/3 w-full px-8 pt-8">
        <div className="mx-auto">
          {flash.notice && (
            <p className="py-2 px-3 bg-green-50 mb-5 text-green-500 font-medium rounded-lg inline-block">
              {flash.notice}
            </p>
          )}

          <h1 className="font-bold text-4xl">Contact #{contact.id}</h1>

          <Contact contact={contact} />

          <Link
            href={`/contacts/${contact.id}/edit`}
            className="mt-2 rounded-lg py-3 px-5 bg-gray-100 inline-block font-medium"
          >
            Edit this contact
          </Link>
          <Link
            href="/contacts"
            className="ml-2 rounded-lg py-3 px-5 bg-gray-100 inline-block font-medium"
          >
            Back to contacts
          </Link>
          <div className="inline-block ml-2">
            <Link
              href={`/contacts/${contact.id}`}
              as="button"
              method="delete"
              className="mt-2 rounded-lg py-3 px-5 bg-gray-100 font-medium"
            >
              Destroy this contact
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
