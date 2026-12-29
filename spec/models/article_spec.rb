# == Schema Information
#
# Table name: articles
#
#  id         :bigint           not null, primary key
#  content    :text
#  sandbox    :boolean          default(TRUE)
#  slug       :string           not null
#  title      :string           not null
#  created_at :datetime         not null
#  updated_at :datetime         not null
#  folder_id  :bigint
#  user_id    :bigint
#
# Indexes
#
#  index_articles_on_folder_id  (folder_id)
#  index_articles_on_slug       (slug) UNIQUE
#  index_articles_on_user_id    (user_id)
#
require 'rails_helper'

RSpec.describe Article, type: :model do
  pending "add some examples to (or delete) #{__FILE__}"
end
