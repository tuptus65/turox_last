import AppLayout from "~/layouts/AppLayout.jsx";
import logoUrl from "~/assets/turox_logo.png";

export default function Index() {
  return (
      <div className="max-w-3xl mx-auto">
          {/* Karta wizytówki */}
          <div className="bg-white shadow-lg rounded-sm border border-gray-200 p-8 flex flex-col md:flex-row items-center justify-between">

              {/* Logo po lewej */}
              <div className="mb-6 md:mb-0 flex-shrink-0">
                  <img
                      src={logoUrl}
                      alt="Turox Logo"
                      className="h-24 w-auto object-contain"
                  />
              </div>

              {/* Dane firmy na środku / po prawej */}
              <div className="text-center flex-grow">
                  <h1 className="text-3xl font-serif font-bold text-gray-900 tracking-wide">
                      Turox
                  </h1>
                  <h2 className="text-2xl font-serif font-bold text-gray-900 mt-2">
                      Wojciech Gabor
                  </h2>
                  <p className="italic text-gray-700 text-lg font-serif mt-1">
                      Usługi informatyczne
                  </p>

                  <div className="mt-4 text-sm text-gray-800 space-y-1">
                      <p>kom. 691 168 756</p>
                      <p>e-mail tuptus @ turox.org.pl</p>
                  </div>
              </div>
          </div>
      </div>
  );
}

Index.layout = (page) => <AppLayout>{page}</AppLayout>
