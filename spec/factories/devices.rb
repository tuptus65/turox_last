# == Schema Information
#
# Table name: devices
#
#  id           :bigint           not null, primary key
#  zombie_token :string
#  created_at   :datetime         not null
#  updated_at   :datetime         not null
#  visitor_id   :string
#
# Indexes
#
#  index_devices_on_visitor_id    (visitor_id)
#  index_devices_on_zombie_token  (zombie_token)
#
FactoryBot.define do
  factory :device do
    visitor_id { "MyString" }
    zombie_token { "MyString" }
  end
end
