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
require 'rails_helper'

RSpec.describe Device, type: :model do
  pending "add some examples to (or delete) #{__FILE__}"
end
