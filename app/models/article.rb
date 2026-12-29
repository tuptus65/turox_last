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
class Article < ApplicationRecord
  extend FriendlyId
  belongs_to :user
  belongs_to :folder, optional: true

  validates :title, presence: true
  validates :slug, presence: true, uniqueness: true

  friendly_id :title, use: :slugged

  def breadcrumbs
    return [] unless folder
    folder.path.map do |f|
      {
        name: f.name,
        slug: f.slug
      }
    end
  end

  def should_generate_new_friendly_id?
    title_changed? || super
  end
end
