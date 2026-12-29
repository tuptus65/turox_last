# frozen_string_literal: true

module Admin
  module ImageSerializer
    extend ActiveSupport::Concern
    include Rails.application.routes.url_helpers

    def serialize_image(image)
      attached = image.file.attached?
      image.as_json(only: [ :id, :name, :alt_text, :metadata ]).merge(
        thumb_url: attached ? url_for(image.file.variant(:thumb)) : nil,
        original_url: attached ? url_for(image.file) : nil,
        user: image.user.as_json(only: [ :id, :name ]),
        folder_id: image.folder ? image.folder.id : nil,
        created_at: I18n.l((image.created_at || Time.zone.now), format: :long)
      ).merge(
        'canView': policy(image).show?,
        'canEdit': policy(image).update?,
        'canDelete': policy(image).destroy?
      )
    end
  end
end
