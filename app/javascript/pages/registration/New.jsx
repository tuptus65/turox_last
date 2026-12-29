import React from "react";
import {Head, useForm, usePage} from "@inertiajs/react";
import AppLayout from "~/layouts/AppLayout";
import InputLabel from "~/components/InputLabel";
import TextInput from "~/components/TextInput";
import PrimaryButton from "~/components/PrimaryButton";
import {registration_path} from "~/routes";
import {useI18n} from "~/utils/useI18n";
import InputError from "~/components/InputError";

function New() {
  const {t, h} = useI18n()
  const {data, setData,errors, post, processing, reset} = useForm({
    user: {
      name: "",
      email: "",
      password: "",
      password_confirmation: "",
    }
  });

  const { flash } = usePage().props;
  const alert = flash?.alert;

  const submit = (e) => {
    e.preventDefault();

    post(registration_path(), {
      onFinish: () => reset('password', 'password_confirmation'),
    });
  };

  return (
    <AppLayout>
      <Head title={t('registration.title')} />
      <div className="flex flex-1 flex-col">
        <header className="shadow-md mb-2 w-full py-2 px-2 rounded-md">
          <h1 className="text-4xl font-serif font-bold">{t('registration.title')}</h1>
        </header>
        <div className="flex flex-col max-w-md mx-auto mt-8 bg-gray-50 rounded-md shadow-md" >
          {alert && (
              <div className="p-4 mt-4 mx-4 text-white rounded-md bg-red-600">
                {alert}
              </div>
          )}
          <form onSubmit={submit} className="shadow-md p-6">
            <div>
              <InputLabel htmlFor="name" value={h('user','name')}  />
              <TextInput
                  type="text"
                  id="name"
                  name="name"
                  value={data.user.name}
                  className="mt-1 block w-full"
                  onChange={(e) => setData('user.name', e.target.value)}
              />
              <InputError message={errors?.name?.join(', ')} className="mt-2"/>
            </div>
            <div className="mt-5">
              <InputLabel htmlFor="email">{h('user', 'email')}</InputLabel>
              <TextInput
                  type="email"
                  name="email"
                  id="email"
                  value={data.user.email}
                  className="block shadow rounded-md border border-gray-400 outline-none px-3 py-2 mt-2 w-full"
                  onChange={(e) => setData('user.email', e.target.value)}
              />
              <InputError message={errors?.email?.join(', ')} className="mt-2"/>
            </div>
            <div className="mt-5">
              <InputLabel htmlFor="password" value={h('user','password')}/>
              <TextInput
                  type="password"
                  id="password"
                  name="password"
                  value={data.user.password}
                  className="mt-1 block w-full"
                  onChange={(e) => setData('user.password', e.target.value)}
              />
              <InputError message={errors?.password?.join(', ')} className="mt-2"/>
            </div>
            <div className="mt-5">
              <InputLabel htmlFor="password-confirmation" value={h('user','password_confirmation')}/>
              <TextInput
                  type="password"
                  id="password-confirmation"
                  name="password_confirmation"
                  value={data.user.password_confirmation}
                  className="mt-1 block w-full"
                  onChange={(e) => setData('user.password_confirmation', e.target.value)}
              />
              <InputError message={errors?.password_confirmation?.join(', ')} className="mt-2"/>
            </div>
            <div className="flex justify-between mt-5">
              <PrimaryButton
                  className="mt-4"
                  disabled={processing}
                  type="submit"
              >
                {t('registration.new.Register')}
              </PrimaryButton>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}

export default New;