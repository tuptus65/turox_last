class ImagesController < InertiaController
  before_action :set_image, only: %i[ show edit update destroy ]

  # GET /images
  def index
    @images = Image.all
    render inertia: {
      images: @images.map do |image|
        serialize_image(image)
      end
    }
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
    render inertia: {
      image: serialize_image(@image)
    }
  end

  # GET /images/1/edit
  def edit
    render inertia: {
      image: serialize_image(@image)
    }
  end

  # POST /images
  def create
    @image = Image.new(image_params)

    if @image.save
      redirect_to @image, notice: "Image was successfully created."
    else
      redirect_to new_image_url, inertia: { errors: @image.errors }
    end
  end

  # PATCH/PUT /images/1
  def update
    if @image.update(image_params)
      redirect_to @image, notice: "Image was successfully updated."
    else
      redirect_to edit_image_url(@image), inertia: { errors: @image.errors }
    end
  end

  # DELETE /images/1
  def destroy
    @image.destroy!
    redirect_to images_url, notice: "Image was successfully destroyed."
  end

  private
    # Use callbacks to share common setup or constraints between actions.
    def set_image
      @image = Image.find(params[:id])
    end

    # Only allow a list of trusted parameters through.
    def image_params
      params.require(:image).permit(:name, :alt_text, :folder_id, :file_size, :width, :height, :content_type)
    end

    def serialize_image(image)
      image.as_json(only: [
        :id, :name, :alt_text, :folder_id, :file_size, :width, :height, :content_type
      ])
    end
end
