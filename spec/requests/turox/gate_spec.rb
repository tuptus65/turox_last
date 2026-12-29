require 'rails_helper'

RSpec.describe "Turox::Gates", type: :request do
  describe "GET /index" do
    it "returns http success" do
      get "/turox/gate/index"
      expect(response).to have_http_status(:success)
    end
  end

end
