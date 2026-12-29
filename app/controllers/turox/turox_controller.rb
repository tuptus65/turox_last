# frozen_string_literal: true

class Turox::TuroxController < InertiaController
  before_action :ensure_visitor_authorized

  private

  def ensure_visitor_authorized
    return true if current_user && current_user.is_friend?

    false
  end
end
