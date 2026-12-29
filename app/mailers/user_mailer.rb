class UserMailer < ApplicationMailer
  def confirmation_email(user)
    @user = user
    @token = user.confirmation_token

    mail(
      to: @user.email,
      subject: I18n.t("mail_confirmation.subject")
    )
  end
end
