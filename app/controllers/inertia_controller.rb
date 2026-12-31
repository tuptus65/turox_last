# frozen_string_literal: true

class InertiaController < ApplicationController
  inertia_share do
    user_props = {}
    if log_in?
      user_props = {
        current_user: {
          name: current_user.name,
          email: current_user.email,
          avatar: current_user.avatar.blank? ? nil : url_for(current_user.avatar),
          roles: current_user.roles.to_a,
          canViewPanel: policy(:dashboard).index?,
          canViewUsers: policy(User).index?,
          canViewFolders: policy(Folder).index?
          # canViewArticles: policy(Article).index?
        }
      }
    end
    folders_scope = if request.path.start_with?("/admin")
                      policy_scope(Folder).roots.order(:name)
    elsif request.path.start_with?("/turox")
                      policy_scope(Folder).roots.where(is_public: true).order(:name)
    else
                      []
    end
    {
      locale: I18n.locale,
      flash: -> { flash.to_hash },
      menu_folders: folders_scope.as_json(only: [ :name, :slug ])
    }.merge(user_props)
  end
end
