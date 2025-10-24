Rails.application.routes.draw do
  # GraphQL endpoint
  post "/graphql", to: "graphql#execute"
  
  # REST API endpoints for authentication
  namespace :api do
    namespace :v1 do
      post 'auth/login', to: 'auth#login'
      post 'auth/logout', to: 'auth#logout'
      get 'auth/me', to: 'auth#me'
    end
  end

  # File uploads
  post '/api/v1/uploads', to: 'uploads#create'

  # Flipper UI for feature flags
  mount Flipper::UI.app(Flipper) => "/flipper" if Rails.env.development?

  # Sidekiq Web UI
  require 'sidekiq/web'
  mount Sidekiq::Web => '/sidekiq' if Rails.env.development?

  # Health check
  get '/health', to: 'health#check'
end
