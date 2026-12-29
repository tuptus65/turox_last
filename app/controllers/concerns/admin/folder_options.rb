# frozen_string_literal: true

module Admin
  module FolderOptions
    def folder_options
      Folder.all.sort_by_ancestry(Folder.all).map { |f|
        { value: f.id, label: "#{'— ' * f.depth} #{f.name}" }
      }
    end
  end
end
