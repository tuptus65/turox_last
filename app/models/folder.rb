# == Schema Information
#
# Table name: folders
#
#  id         :bigint           not null, primary key
#  ancestry   :string
#  is_public  :boolean          default(FALSE)
#  name       :string
#  slug       :string           not null
#  created_at :datetime         not null
#  updated_at :datetime         not null
#
# Indexes
#
#  index_folders_on_ancestry  (ancestry)
#  index_folders_on_slug      (slug) UNIQUE
#
class Folder < ApplicationRecord
  has_ancestry
  include FriendlyId
  friendly_id :name, use: :slugged

  has_many :articles, dependent: :nullify
  has_many :images, dependent: :nullify

  validates :name, presence: true

  def should_generate_new_friendly_id?
    name_changed? || super
  end
end
