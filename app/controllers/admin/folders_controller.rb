class Admin::FoldersController < InertiaController
  include Admin::ArticleSerializer
  include Admin::ImageSerializer
  before_action :set_folder, only: %i[ show edit update destroy ]

  # GET /folders
  def index
    authorize Folder
    nodes = policy_scope(Folder).order(:name).arrange
    render inertia: {
      folders: format_tree(nodes)
    }
  end

  # GET /folders/1
  def show
    @folders = policy_scope(Folder).sort_by_ancestry(Folder.all)
    if params[:id] == "uncategorized"
      # Logika dla wirtualnego folderu
      @selected_folder = {
        id: "uncategorized",
        name: t("folders.uncategorized"),
        slug: "uncategorized",
        parent_id: nil,
        is_virtual: true
      }
      @articles = Article.where(folder_id: nil).includes(:user)
      @images = Image.where(folder_id: nil).includes(:user)
    else
      @articles = @folder.articles.order(created_at: :desc).includes(:user)
      @images = @folder.images.order(created_at: :desc).includes(:user)
      @selected_folder = @folder
    end

    render inertia: "admin/folders/index", props: {
      folders: @folders.map { |f| serialize_folder(f) },
      articles: @articles.map { |a| serialize_article(a) },
      images: @images.map { |i| serialize_image(i) },
      selected_folder: serialize_folder(@selected_folder)
    }
  end

  # GET /folders/new
  def new
    @folder = Folder.new
    authorize @folder
    render inertia: {
      folder: serialize_folder(@folder),
      folder_options: folder_options_for_select
    }
  end

  # GET /folders/1/edit
  def edit
    render inertia: {
      folder: serialize_folder(@folder),
      folder_options: folder_options_for_select
    }
  end

  # POST /folders
  def create
    @folder = Folder.new(folder_params)
    authorize @folder

    if @folder.save
      redirect_to admin_folder_path(@folder), notice: "Folder was successfully created."
    else
      render inertia: "admin/folders/new", props: {
        folder: serialize_folder(@folder),
        folder_options: folder_options_for_select,
        errors: @folder.errors
      }
    end
  end

  # PATCH/PUT /folders/1
  def update
    if @folder.update(folder_params)
      redirect_to admin_folder_path(@folder), notice: "Folder was successfully updated."
    else
      render inertia: "admin/folders/edit", props: {
        folder: serialize_folder(@folder),
        folder_options: folder_options_for_select,
        errors: @folder.errors
      }
    end
  end

  # DELETE /folders/1
  def destroy
    @folder.destroy!
    redirect_to admin_folders_url, notice: "Folder was successfully destroyed."
  end

  private
    # Use callbacks to share common setup or constraints between actions.
    def set_folder
      if params[:id] == "uncategorized"
        authorize Folder, :show?
        return nil
      end

      @folder = policy_scope(Folder).find(params[:id])
      authorize @folder
    end

    # Only allow a list of trusted parameters through.
    def folder_params
      params.require(:folder).permit(:name, :parent_id, :is_public)
    end

    def serialize_folder(folder)
      return nil if folder.nil?

      if folder.is_a? Hash
        folder.merge(
          'canView': true,
          'canEdit': false,
          'canDelete': false
        )
      else
        folder.as_json(only: [
          :id, :name, :ancestry, :slug, :is_public
        ]).merge(
          'parent_id': folder.parent_id,
          'canView': policy(folder).show?,
          'canEdit': policy(folder).update?,
          'canDelete': policy(folder).destroy?
        )
      end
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
