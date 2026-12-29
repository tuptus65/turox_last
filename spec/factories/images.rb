# == Schema Information
#
# Table name: images
#
#  id         :bigint           not null, primary key
#  alt_text   :string
#  metadata   :jsonb            not null
#  name       :string           not null
#  slug       :string
#  created_at :datetime         not null
#  updated_at :datetime         not null
#  folder_id  :bigint
#  user_id    :bigint
#
# Indexes
#
#  index_images_on_folder_id  (folder_id)
#  index_images_on_metadata   (metadata) USING gin
#  index_images_on_slug       (slug)
#  index_images_on_user_id    (user_id)
#
FactoryBot.define do
  find_user = ->(trait_name) {
    attrs = FactoryBot.attributes_for(:user, trait_name)
    User.find_by(name: attrs[:name]) || FactoryBot.create(:user, trait_name)
  }

  factory :image do
    sequence(:name) do
      Faker::Config.locale = "pl"
      Faker::Book.title
    end
    alt_text { name }
    user { find_user.call(:admin) }
    folder { nil }
    metadata { {} }

    trait :zachod do
      name { "Zachód" }
      user_id { find_user.call(:admin).id }
      metadata { { width: 1680, height: 1050, content_type: "image/jpeg", byte_size: 257065 } }
      file { Rack::Test::UploadedFile.new(Rails.root.join('spec/fixtures/files/zachod.jpg'), 'image/jpeg') }
    end

    trait :noc do
      name { "Noc" }
      user_id { find_user.call(:admin).id }
      metadata { { width: 1600, height: 1200, content_type: "image/jpeg", byte_size: 608696 } }
      file { Rack::Test::UploadedFile.new(Rails.root.join('spec/fixtures/files/noc.jpg'), 'image/jpeg') }
    end
  end
end
