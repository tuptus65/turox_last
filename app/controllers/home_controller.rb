class HomeController < InertiaController
  def index
    skip_authorization
    render inertia: "home/index"
  end
end
