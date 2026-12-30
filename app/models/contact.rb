class Contact

  include ActiveModel::Validations

  attr_accessor :mail
  attr_accessor :subject
  attr_accessor :message

  validates :mail, presence: true, format: { with: URI::MailTo::EMAIL_REGEXP, message: :only_allows_valid_emails }
  validates :subject, presence: true

  def initialize
  end

end