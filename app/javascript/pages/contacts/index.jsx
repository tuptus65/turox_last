import { Head, Link, usePage } from '@inertiajs/react'
import { Fragment } from 'react'
import Contact from './contact'

export default function Index({ contacts }) {
  const { flash } = usePage()

  return (
    <>
      <Head title="Contacts" />
      <div className="mx-auto md:w-2/3 w-full px-8 pt-8">
        {flash.notice && (
          <p className="py-2 px-3 bg-green-50 mb-5 text-green-500 font-medium rounded-lg inline-block">
            {flash.notice}
          </p>
        )}
        <div className="flex justify-between items-center">
          <h1 className="font-bold text-4xl">Contacts</h1>
          <Link
            href="/contacts/new"
            className="rounded-lg py-3 px-5 bg-blue-600 text-white block font-medium"
          >
            New contact
          </Link>
        </div>

        <div className="min-w-full">
          {contacts.map((contact) => (
            <Fragment key={contact.id}>
              <Contact contact={contact} />
              <p>
                <Link
                  href={`/contacts/${contact.id}`}
                  className="ml-2 rounded-lg py-3 px-5 bg-gray-100 inline-block font-medium"
                >
                  Show this contact
                </Link>
              </p>
            </Fragment>
          ))}
        </div>
      </div>
    </>
  )
}
