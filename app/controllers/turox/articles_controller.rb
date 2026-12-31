class Turox::ArticlesController < Turox::TuroxController
  before_action :set_article, only: %i[ show ]

  # GET /articles/1
  def show
    folder = @article.folder
    articles = folder.articles

    render inertia: {
      article: serialize_article(@article),
      articles: articles ? articles.map { |a| a.as_json(only: [ :title, :sandbox, :id, :slug ]) } : null
    }
  end

  private
    # Use callbacks to share common setup or constraints between actions.
    def set_article
      @article = policy_scope(Article).find(params[:id])
      authorize @article
    end

    def serialize_article(article)
      article.as_json(only: [
        :id, :title, :content, :sandbox
      ]).merge(
        user: article.user.as_json(only: [ :id, :name ]),
        breadcrumbs: article.breadcrumbs
      )
    end
end
