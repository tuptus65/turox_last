class Admin::ImagesController < InertiaController
  include Admin::FolderOptions
  include Admin::ImageSerializer
  before_action :set_image, only: %i[ show edit update destroy ]

  # GET /images
  def index
    authorize Image
    if params[:folder_id]
      @images = policy_scope(Image).where(folder_id: params[:folder_id]).order(name: :asc)
    else
      @images = policy_scope(Image).where(folder_id: nil).order(name: :asc)
    end
    respond_to do |format|
      format.html {
        render inertia: "admin/images/index", props: {
          images: @images.map { |img| serialize_image(img) }
        }
      }
      format.json {
        render json: {
          images: @images.map { |img| serialize_image(img) }
        }
      }
    end
  end

  # GET /images/1
  def show
    render inertia: {
      image: serialize_image(@image)
    }
  end

  # GET /images/new
  def new
    @image = Image.new
    @image.folder = Folder.find(params[:folder_id]) if params[:folder_id]
    authorize @image
    render inertia: {
      image: serialize_image(@image),
      folder_options: folder_options
    }
  end

  # GET /images/1/edit
  def edit
    render inertia: {
      image: serialize_image(@image),
      folder_options: folder_options
    }
  end

  # POST /images
  def create
    @image = Image.new(image_params)
    @image.user = current_user
    authorize @image

    if @image.save
      folder_id = @image.folder ? @image.folder.slug : "uncategorized"
      redirect_to admin_folder_path(folder_id), notice: "Image was successfully created."
    else
      render inertia: "pages/admin/images/new", props: {
        image: serialize_image(@image),
        folder_options: folder_options,
        errors: @image.errors
      }
    end
  end

  # PATCH/PUT /images/1
  def update
    filtered_params = image_params
    filtered_params.delete(:file) if filtered_params[:file].blank?

    if @image.update(filtered_params)
      folder_id = @image.folder ? @image.folder.slug : "uncategorized"
      redirect_to admin_folder_path(folder_id), notice: "Image was successfully updated."
    else
      render inertia: "pages/admin/images/edit", props: {
        image: serialize_image(@image),
        folder_options: folder_options,
        errors: @image.errors
      }
    end
  end

  # DELETE /images/1
  def destroy
    folder_id = @image.folder ? @image.folder.slug : "uncategorized"
    @image.destroy!
    redirect_to admin_folder_path(folder_id), notice: "Image was successfully destroyed."
  end

  private
    # Use callbacks to share common setup or constraints between actions.
    def set_image
      @image = policy_scope(Image).find(params[:id])
      authorize @image
    end

    # Only allow a list of trusted parameters through.
    def image_params
      params.require(:image).permit(:name, :alt_text, :folder_id, :file)
    end
end
