Rails.application.routes.draw do
  resources :contacts, only: [ :new, :create ]
  namespace :turox do
    get "gate", to: "gate#index"
    post "gate", to: "gate#create"
    root "home#index"
    resources :folders, only: [ :show ]
    resources :articles, only: [ :show ]
  end
  # Serve static files from .well-known directory
  get ".well-known/*path", to: ->(env) {
    path = env["PATH_INFO"].sub("/.well-known/", "")
    file_path = Rails.root.join("public", ".well-known", path)

    if File.exist?(file_path) && File.file?(file_path)
      [ 200, { "Content-Type" => "application/json", "Access-Control-Allow-Origin" => "*" }, [ File.read(file_path) ] ]
    else
      [ 404, { "Content-Type" => "text/plain" }, [ "Not Found" ] ]
    end
  }

  resources :images, only: [ :show ]
  resources :articles, only: [ :show ]
  # resources :folders, only: [ :show ]
  get "about" =>"about#index"
  get "registration" => "registration#new"
  post "registration" =>"registration#create"
  get "confirmation" =>"registration#confirmation"
  post "confirmation" =>"registration#confirm"
  get "profile" => "profile#edit", as: :profile
  put "profile" => "profile#update"
  get "login" => "session#new", as: :login
  post "login" => "session#create"
  delete "logout" => "session#destroy"
  namespace :admin do
    resources :articles
    resources :folders
    resources :images
    root "dashboard#index"
    resources :users
  end
  get "home/index"
  root "home#index"

  # Redirect to localhost from 127.0.0.1 to use same IP address with Vite server
  constraints(host: "127.0.0.1") do
    get "(*path)", to: redirect { |params, req| "#{req.protocol}localhost:#{req.port}/#{params[:path]}" }
  end
  # root 'inertia_example#index'
  # get 'inertia-example', to: 'inertia_example#index'
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  # get "up" => "rails/health#show", as: :rails_health_check

  # Render dynamic PWA files from app/views/pwa/* (remember to link manifest in application.html.erb)
  # get "manifest" => "rails/pwa#manifest", as: :pwa_manifest
  # get "service-worker" => "rails/pwa#service_worker", as: :pwa_service_worker

  # Defines the root path route ("/")
  # root "posts#index"
end
