class Turox::HomeController < Turox::TuroxController
  def index
    skip_authorization
    if !log_in?
      redirect_to login_path
      return
    end
    if !current_user.is_friend?
      redirect_to turox_gate_path
      return
    end
    render inertia: true
  end
end
