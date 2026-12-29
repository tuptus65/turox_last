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
class Image < ApplicationRecord
  extend FriendlyId
  friendly_id :name, use: :slugged

  belongs_to :folder, optional: true
  belongs_to :user
  has_one_attached :file do |attachable|
    attachable.variant :thumb, resize_to_limit: [ 300, 300 ], preprocessed: true
  end

  validates :name, presence: true

  store_accessor :metadata, :width, :height, :content_type, :byte_size

  before_validation :set_default_alt_text, on: :create
  after_commit :sync_metadata, on: [ :create, :update ]

  def sync_metadata
    return unless file.attached? && file.blob.analyzed?

    update_column(:metadata, {
      width: file.blob.metadata[:width],
      height: file.blob.metadata[:height],
      content_type: file.blob.content_type,
      byte_size: file.blob.byte_size
    })
  end

  def set_default_alt_text
    self.alt_text = name if alt_text.blank?
  end

  def should_generate_new_friendly_id?
    name_changed? || super
  end
end
