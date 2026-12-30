class Admin::ArticlesController < InertiaController
  include Admin::ArticleSerializer
  include Admin::FolderOptions
  before_action :set_article, only: %i[ show edit update destroy ]

  # GET /articles
  def index
    authorize Article
    @articles = policy_scope(Article).all
    render inertia: {
      articles: @articles.map do |article|
        serialize_article(article)
      end
    }
  end

  # GET /articles/1
  def show
    render inertia: {
      article: serialize_article(@article)
    }
  end

  # GET /articles/new
  def new
    @article = Article.new
    params[:folder_id] = nil if params[:folder_id] == "uncategorized"
    @article.folder = Folder.find(params[:folder_id]) if params[:folder_id]
    authorize @article
    render inertia: {
      article: serialize_article(@article),
      folder_options: folder_options
    }
  end

  # GET /articles/1/edit
  def edit
    render inertia: {
      article: serialize_article(@article),
      folder_options: folder_options
    }
  end

  # POST /articles
  def create
    @article = Article.new(article_params)
    @article.user = current_user
    authorize @article

    if @article.save
      folder_id = @article.folder ? @article.folder.slug : "uncategorized"
      redirect_to admin_folder_path(folder_id), notice: "Article was successfully created."
    else
      render inertia: "admin/articles/new", props: {
        article: serialize_article(@article),
        folder_options: folder_options,
        errors: @article.errors }
    end
  end

  # PATCH/PUT /articles/1
  def update
    if @article.update(article_params)
      folder_id = @article.folder ? @article.folder.slug : "uncategorized"
      redirect_to admin_folder_path(folder_id), notice: "Article was successfully updated."
    else
      render inertia: "admin/articles/edit", props:
        {
          article: serialize_article(@article),
          folder_options: folder_options,
          errors: @article.errors
        }
    end
  end

  # DELETE /articles/1
  def destroy
    @article.destroy!
    redirect_to admin_articles_url, notice: "Article was successfully destroyed."
  end

  private

  # Use callbacks to share common setup or constraints between actions.
  def set_article
    @article = policy_scope(Article).find(params[:id])
    authorize @article
  end

  # Only allow a list of trusted parameters through.
  def article_params
    params.require(:article).permit(:title, :content, :sandbox, :folder_id)
  end
end
