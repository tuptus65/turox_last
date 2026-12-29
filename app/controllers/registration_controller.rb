class RegistrationController < ApplicationController
  def new
    skip_authorization
    render inertia: "registration/New"
  end

  def create
    skip_authorization
    user = User.new(user_params)
    if user.save
      send_confirmation_email(user)
      redirect_to confirmation_path
    else
      render inertia: "registration/New", props: {
        errors: user.errors
      }
    end
  end

  def confirmation
    skip_authorization
    render inertia: "registration/Confirmation"
  end

  def confirm
    skip_authorization
    user = User.find_by_confirmation_token(params[:confirmation_token])
    if user.present?
      user.update_attribute(:confirmed_at, Time.current)
      user.update_attribute(:confirmation_token, nil)
      Current.user = user
      user.regenerate_token
      session[:token] = user.token
      redirect_to root_path
    else
      render inertia: "registration/Confirmation",
             props: {
               errors: { base: "Invalid confirmation token" }
             }
    end
  end

  private

  def user_params
    params.require(:user).permit(:name, :email, :password, :password_confirmation)
  end

  def send_confirmation_email(user)
    token = rand(100_000..999_999).to_s.rjust(6, "0")
    user.update_attribute(:confirmation_token, token)
    UserMailer.confirmation_email(user).deliver_later
  end
end
