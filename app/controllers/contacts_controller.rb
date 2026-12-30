class ContactsController < InertiaController
  MIN_SUBMIT_SECONDS = 3

  rate_limit to: 5, within: 1.hour, only: :create,
             with: -> { redirect_to new_contact_path, alert: t("contacts.rate_limited") }

  # GET /contacts/new
  def new
    skip_authorization
    render inertia: true
  end

  # POST /contacts
  def create
    skip_authorization

    if bot_submission?
      Rails.logger.info("[Contacts] odrzucono podejrzane zgłoszenie (bot) z #{request.remote_ip}")
      redirect_to root_path, notice: t("contacts.created")
      return
    end

    @contact = Contact.new
    @contact.mail = params[:email]
    @contact.subject = "Formularz kontaktowy"
    @contact.message = params[:message]
    if @contact.valid?
      NotificationsMailer.contact(@contact).deliver
    end
    redirect_to root_path, notice: t("contacts.created")
  end

  private
    def honeypot_filled?
      params[:website].present?
    end

    def submitted_too_fast?
      rendered_at = Time.zone.at(Integer(params[:form_rendered_at]))
      Time.current - rendered_at < MIN_SUBMIT_SECONDS
    rescue ArgumentError, TypeError
      true
    end

    def bot_submission?
      honeypot_filled? || submitted_too_fast?
    end
end
