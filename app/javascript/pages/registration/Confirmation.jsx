import React from "react";
import AppLayout from "~/layouts/AppLayout";
import {Head, Link, useForm} from "@inertiajs/react";
import { useI18n } from "~/utils/useI18n";
import InputLabel from "~/components/InputLabel";
import TextInput from "~/components/TextInput";
import PrimaryButton from "~/components/PrimaryButton";
import {confirmation_path} from "~/routes";
import InputError from "~/components/InputError";

function Confirmation() {
  const {t} = useI18n()
  const {data, setData,errors, post, processing, reset} = useForm({
    confirmation_token: '',
  });

  const submit = (e) => {
    e.preventDefault();

    post(confirmation_path(), {
      onFinish: () => {},
    });
  };

  return (
    <AppLayout>
      <Head title={t('registration.title')} />

      <div className="flex flex-1 justify-center items-center">
        <div className="flex flex-col max-w-md mx-auto mt-8 bg-gray-50 rounded-md shadow-md" >
          <p className="mt-4 mx-2 text-center shadow shadow-gray-200 shadow-md">{t('registration.confirmation.message')}</p>
          <form onSubmit={submit} className="shadow-md p-6">
            <div>
              <InputLabel htmlFor="code" value={t('registration.confirmation.code')}  />
              <TextInput
                  type="text"
                  id="code"
                  name="code"
                  value={data.code}
                  className="mt-1 block w-full"
                  onChange={(e) => setData('confirmation_token', e.target.value)}
              />
              <InputError
                message={errors.base}
                className="mt-2"
              />
            </div>
            <div className="flex justify-between">
              <PrimaryButton
                  className="mt-4"
                  disabled={processing}
                  type="submit"
              >
                {t('common.Save')}
              </PrimaryButton>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}

export default Confirmation;