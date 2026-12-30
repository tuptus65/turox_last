import AppLayout from "~/layouts/AppLayout";
import { Head } from "@inertiajs/react"
import { useI18n } from "~/utils/useI18n";
import turox_logo_full from "~/assets/turox_logo_full.png";
import Article from "../articles/article";

function Index({article}) {
  const {t} = useI18n();

  return (
      <AppLayout>
          <Head title={t('menu.About')}/>
          {article && (
            <div className="m-auto md:max-w-7xl w-full md:px-8 pt-8">
                <Article article={article}/>
            </div>
          )}
          {!article && (
          <div className="font-serif w-fit m-auto bg-white p-4 flex justify-between items-center shadow shadow-xl shadow-gray-400">
              <img src={turox_logo_full} alt="Turox" />
              <div className="ml-8">
                  <h1 className="text-4xl text-center border-none"><strong>Turox</strong></h1>
                  <h2 className="text-2xl text-center border-none"><strong>Wojciech Gabor</strong></h2>
                  <h3 className="text-xl text-center border-none"><em>Usługi informatyczne</em></h3>
                  <div className="text-center">kom. 691 168 756</div>
                  <div className="text-center">e-mail: tuptus @ turox.org.pl</div>
              </div>
          </div>
          )}
      </AppLayout>
  );
}

export default Index;