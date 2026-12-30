import { Head, useForm } from '@inertiajs/react';
import useI18n from '~/hooks/useI18n'
import Card from '~/components/Card';
import FormField from '~/components/FormField';
import PrimaryButton from '~/components/PrimaryButton';
import TextareaField from '~/components/TextareaField';
import useAutoFocusHeading from '~/hooks/useAutoFocusHeading';
import AppLayout from '~/layouts/AppLayout';
import { contacts_path } from '~/routes';

function New({ errors }) {
  const { t, h } = useI18n()
  const headingRef = useAutoFocusHeading()
  const { data, setData, post, processing } = useForm({
    email: '',
    message: '',
    website: '',
    form_rendered_at: Math.floor(Date.now() / 1000),
  })

  function handleSubmit(e) {
    e.preventDefault()
    post(contacts_path())
  }

  return (
    <>
      <Head title="Kontakt" />

      <div className="mx-auto md:w-2/3 w-full px-8 pt-8">
        <h1 ref={headingRef} className="font-bold text-4xl">Kontakt</h1>

        <Card>
          <form onSubmit={handleSubmit} className='space-y-5' noValidate>
            <div aria-hidden="true" className='hidden'>
              <FormField
                id="website"
                name="website"
                label="Website"
                value={data.website}
                tabIndex={-1}
                onChange={(e) => setData('website', e.target.value)}
              />
            </div>

            <FormField
              id="email"
              label={t('contacts.new.email')}
              type="email"
              autoComplete="email"
              required
              value={data.email}
              onChange={(e) => setData('email', e.target.value)}
              error={errors?.email}
            />
              
            <TextareaField
              id="message"
              label={t('contacts.new.message')}
              rows={5}
              required
              value={data.message}
              onChange={(e) => setData('message', e.target.value)}
              error={errors?.message}
            />

            <PrimaryButton type="submit" disabled={processing} className="">
              {processing ? t('contacts.new.submitting') : t('contacts.new.submit')}
            </PrimaryButton>
          </form>
        </Card>
      </div>
    </>
  )
}

New.layout = (page) => <AppLayout>{page}</AppLayout>;

export default New;