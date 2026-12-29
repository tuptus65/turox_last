require 'rails_helper'

RSpec.describe "Registrations", type: :request, inertia: true do
  describe "GET /new" do
    it "returns http success" do
      get registration_path
      expect(response).to have_http_status(:success)
      expect(inertia).to render_component("registration/New")
    end
  end

  describe "POST /create" do
    it "returns http success" do
      params = {
        user: {
                name: "John Doe",
                email: "john@example.com",
                password: "password",
                password_confirmation: "password"
        }
      }
      expect {
        post registration_path, params: params
      }.to change(User, :count).by(1)

      expect(User.exists?(email: "john@example.com")).to be true
      expect(response).to have_http_status(:redirect)
      expect(ActionMailer::MailDeliveryJob).to have_been_enqueued.with("UserMailer", "confirmation_email", "deliver_now", { args: [ User.last ] })
    end
  end


  describe "GET /confirmation" do
    it "returns http success" do
      get confirmation_path
      expect(inertia).to render_component("registration/Confirmation")
      expect(response).to have_http_status(:success)
    end
  end

  describe "POST /confirmation" do
    let!(:user) { User.find_by(name: "second") }
    it "confirm user 'second' and redir to root_path" do
      user.update!(confirmation_token: "123456", confirmed_at: nil)
      post confirmation_path, params: { confirmation_token: "123456" }
      user.reload
      expect(user.confirmed_at).not_to be_nil
      expect(user.confirmation_token).to be_nil
      expect(response).to have_http_status(:redirect)
    end

    it "not confirm user with bad token" do
      user.update!(confirmation_token: "123456", confirmed_at: nil)

      post confirmation_path, params: { confirmation_token: "wrong_token" }

      user.reload
      expect(user.confirmed_at).to be_nil
      expect(inertia).to render_component("registration/Confirmation")
    end
  end
end
