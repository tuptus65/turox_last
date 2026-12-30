# frozen_string_literal: true

class NotificationsMailer < ApplicationMailer
  def contact(contact)
    @contact = contact

    headers[:reply_to] = @contact.mail

    mail(to: "tuptus@turox.org.pl",
         from: ENV["SMTP_FROM"],
         subject: @contact.subject
    ) do |format|
      format.text { render :contact }
    end
  end
end
