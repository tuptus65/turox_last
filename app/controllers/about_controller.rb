class AboutController < InertiaController
  def index
    skip_authorization
    @article = Article.find_by(slug: "o-mnie")
    render inertia: {
      article: serialize_article(@article)
    }
  end

  private
    def serialize_article(article)
      return nil unless article
      article.as_json(only: [
        :id, :title, :content, :sandbox
      ]).merge(
        user: article.user.as_json(only: [ :id, :name ]),
        breadcrumbs: article.breadcrumbs
      )
    end
end
