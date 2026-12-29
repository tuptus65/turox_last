# frozen_string_literal: true

module Admin
  module ArticleSerializer
    extend ActiveSupport::Concern

    def serialize_article(article)
      article.as_json(only: [ :id, :title, :content, :sandbox ]).merge(
        user: article.user.as_json(only: [ :id, :name ]),
        folder_id: article.folder ? article.folder.id : nil,
        created_at: I18n.l((article.created_at || Time.zone.now), format: :long)
      ).merge(
        'canView': policy(article).show?,
        'canEdit': policy(article).update?,
        'canDelete': policy(article).destroy?
      )
    end
  end
end
