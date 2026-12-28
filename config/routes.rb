Rails.application.routes.draw do
  root "inertia_example#index"
  get "inertia-example", to: "inertia_example#index"
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Render dynamic PWA files from app/views/pwa/* (remember to link manifest in application.html.erb)
  # get "manifest" => "rails/pwa#manifest", as: :pwa_manifest
  # get "service-worker" => "rails/pwa#service_worker", as: :pwa_service_worker

  # Defines the root path route ("/")
  # root "posts#index"

  if Rails.env.development?
    get "/.well-known/appspecific/com.chrome.devtools.json", to: proc {
      payload = {
        workspace: {
          root: Rails.root.to_s,
          uuid: "8a0b1aa3-6eaa-47dd-9958-6503d3759d5c"
        }
      }.to_json

      [
        200,
        {
          "Content-Type" => "application/json; charset=utf-8",
          "Cache-Control" => "no-store"
        },
        [ payload ]
      ]
    }
  end
end
