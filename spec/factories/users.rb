# frozen_string_literal: true

# == Schema Information
#
# Table name: users
#
#  id                 :bigint           not null, primary key
#  confirmation_token :string
#  confirmed_at       :datetime
#  email              :string           not null
#  is_friend          :boolean          default(FALSE)
#  name               :string           not null
#  password_digest    :string
#  roles_mask         :integer          default(0)
#  token              :string
#  created_at         :datetime         not null
#  updated_at         :datetime         not null
#
# Indexes
#
#  index_users_on_confirmation_token  (confirmation_token) UNIQUE
#  index_users_on_name                (name) UNIQUE
#  index_users_on_token               (token) UNIQUE
#
FactoryBot.define do
  factory :user do
    sequence(:name) { |n| "user#{n}" }
    sequence(:email) { |n| "user#{n}@example.com" }
    password { "password" }
    confirmed_at { Time.now }
    roles_mask { 4 }

    trait :first do
      name { "first" }
      email { "first@example.com" }
      roles_mask { 4 }
    end

    trait :second do
      name { "second" }
      email { "second@example.com" }
      roles_mask { 4 }
    end

    trait :admin do
      name { "admin" }
      email { "admin@example.com" }
      roles_mask { 2 }
    end

    trait :root do
      name { "root" }
      email { "root@example.com" }
      roles_mask { 1 }
    end
  end
end
