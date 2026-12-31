class Turox::FoldersController < Turox::TuroxController
  before_action :set_folder, only: %i[ show ]

  # GET /folders/1
  def show
    skip_authorization
    render inertia: {
      folder: serialize_folder(@folder),
      folders: @folder.children.map { |f| serialize_folder(f) }
    }
  end

  private
    # Use callbacks to share common setup or constraints between actions.
    def set_folder
      @folder = policy_scope(Folder).find(params[:id])
    end

    def serialize_folder(folder)
      article = folder.articles.first
      articles = folder.articles
      folder.as_json(only: [
        :id, :name, :slug
      ]).merge(
        'article': article ? article.as_json(only: [
          :id, :title, :content, :sandbox
        ]).merge(
          user: article.user.as_json(only: [ :id, :name ]),
          breadcrumbs: article.breadcrumbs
        ) : nil,
      ).merge(
        'articles': articles ? articles.map { |a| a.as_json(only: [ :title, :sandbox, :id, :slug ]) } : null
      )
    end

    def format_tree(nodes)
      nodes.map do |node, children|
        serialize_folder(node).merge(
          children: format_tree(children)
        )
      end
    end

    def folder_options_for_select
      policy_scope(Folder).sort_by_ancestry(policy_scope(Folder).all).map do |f|
        {
          value: f.id,
          label: "#{'-- ' * f.depth} #{f.name}"
        }
      end
    end
end
