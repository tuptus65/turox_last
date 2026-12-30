import { Head, Link } from '@inertiajs/react'
import Form from './form'

export default function Edit({ contact }) {
  return (
    <>
      <Head title="Editing contact" />

      <div className="mx-auto md:w-2/3 w-full px-8 pt-8">
        <h1 className="font-bold text-4xl">Editing contact</h1>

        <Form
          contact={contact}
          action={`/contacts/${contact.id}`}
          method="patch"
          submitText="Update Contact"
        />

        <Link
          href={`/contacts/${contact.id}`}
          className="ml-2 rounded-lg py-3 px-5 bg-gray-100 inline-block font-medium"
        >
          Show this contact
        </Link>
        <Link
          href="/contacts"
          className="ml-2 rounded-lg py-3 px-5 bg-gray-100 inline-block font-medium"
        >
          Back to contacts
        </Link>
      </div>
    </>
  )
}
