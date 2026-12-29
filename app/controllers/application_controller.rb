class ApplicationController < ActionController::Base
  # Only allow modern browsers supporting webp images, web push, badges, import maps, CSS nesting, and CSS :has.
  allow_browser versions: :modern
  include Pundit::Authorization
  include Pagy::Method

  skip_before_action :verify_authenticity_token, if: -> { Rails.env.test? }

  before_action :set_current_user
  after_action :verify_authorized

  helper_method :current_user, :log_in?

  rescue_from Pundit::NotAuthorizedError, with: :user_not_authorized
  rescue_from ActiveRecord::RecordNotFound, with: :not_found

  def current_user
    @current_user ||= Current.user
  end

  def log_in?
    !!current_user
  end

  private
  def set_current_user
    @current_user = User.unscoped.find_by(token: session[:token]) if session[:token]
  end

  def require_login
    redirect_to login_path, alert: "Please log in to access this page." unless log_in?
  end

  def user_not_authorized
    render inertia: "errors/NotAuthorized", status: 403
  end

  def not_found
    render file: "#{Rails.root}/public/404.html", status: :not_found, layout: false
    # render inertia: "errors/NotFound", status: 404
  end
end
