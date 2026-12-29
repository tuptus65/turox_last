class AboutController < InertiaController
  def index
    skip_authorization
    render inertia: true
  end
end
