class Turox::GateController < Turox::TuroxController
  def index
    skip_authorization

    @device = Device.find_by(zombie_token: session[:zombie_token]) ||
              Device.find_by(visitor_id: params[:visitor_id])

    if @device
      # Znaleźliśmy urządzenie! Sprawdzamy, jacy "Przyjaciele" z niego korzystali.
      @recognized_friends = @device.users.where(is_friend: true)

      render inertia: "turox/gate/index", props: {
        friends: @recognized_friends.as_json(only: [ :id, :username, :avatar_url ]),
        device_known: true
      }
    else
      # Całkowicie obca osoba lub wyczyszczony cache
      gate_service = MoriaGateService.new
      @gate_data = gate_service.gate_data

      render inertia: "turox/gate/index", props: {
        is_night: @gate_data[:is_night],
        gate_visible: @gate_data[:gate_visible],
        illumination: @gate_data[:illumination]
      }
    end

    # render inertia: "turox/gate/index", props: {
    #   is_night: true,
    #   gate_visible: true,
    #   illumination: 1
    # }
  end

  def create
    skip_authorization
    if params[:keyword] == "przyjacielu"
      current_user.update(is_friend: true)
      render json: { redirect: turox_root_path }
    else
      render json: { redirect: turox_gate_path }
    end
  end

  def verify_password
    # Zakładamy, że user podał: keyword, visitor_id oraz ewentualnie wybrał profil (user_id)

    if params[:password] == "Mellon"
      user = User.find_by(id: params[:user_id]) || current_user

      if user&.is_friend?
        # Rejestrujemy urządzenie lub aktualizujemy istniejące
        device = Device.find_or_create_by(visitor_id: params[:visitor_id])
        device.update(zombie_token: session[:zombie_token])

        # Łączymy usera z tym urządzeniem (jeśli jeszcze nie są powiązani)
        device.users << user unless device.users.include?(user)

        session[:gate_opened] = true
        redirect_to turox_root_url
      end
    else
      # Błędne hasło - brama milczy
    end
  end
end
