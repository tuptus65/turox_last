require 'rails_helper'

RSpec.describe "Admin::Folders", type: :request do
  let(:admin) { User.find_by(name: "admin") }
  let(:user) { User.find_by(name: "first") }

  let(:baza) { Folder.find("baza-wiedzy") }
  let(:inertia) { Folder.find("inertia-js") }

  let(:inertia_version) { InertiaRails.configuration.version }
  let(:inertia_headers) do
    {
      'X-Inertia' => 'true',
      'X-Inertia-Version' => inertia_version
    }
  end

  let(:valid_attributes) {
    {
      name: "New folder",
      parent_id: baza.id,
      is_public: true
    }
  }

  let(:invalid_attributes) {
    {
      name: "",
      parent_id: nil,
      is_public: nil
    }
  }

  describe "GET /index" do
    it "renders a successful response" do
      sign_in admin
      admin.reload
      get admin_folders_url, headers: inertia_headers
      expect(response).to have_http_status(:success)
      json_response = JSON.parse(response.body)
      expect(json_response["component"]).to eq("admin/folders/index")
    end
  end

  describe "GET /show" do
    it "renders a successful response" do
      sign_in admin
      admin.reload
      get admin_folder_url(baza), headers: inertia_headers
      expect(response).to have_http_status(:success)
      json_response = JSON.parse(response.body)
      expect(json_response["component"]).to eq("admin/folders/index")
    end
  end

  describe "GET /new" do
    it "renders a successful response" do
      sign_in admin
      admin.reload
      get new_admin_folder_url, headers: inertia_headers
      expect(response).to have_http_status(:success)
      json_response = JSON.parse(response.body)
      expect(json_response["component"]).to eq("admin/folders/new")
    end
    it "renders a not authorized response" do
      sign_in user
      user.reload
      get new_admin_folder_url, headers: inertia_headers
      expect(response).to have_http_status(:forbidden)
    end
  end

  describe "GET /edit" do
    it "renders a successful response" do
      sign_in admin
      admin.reload
      get edit_admin_folder_url(baza), headers: inertia_headers
      expect(response).to have_http_status(:success)
      json_response = JSON.parse(response.body)
      expect(json_response["component"]).to eq("admin/folders/edit")
    end
    it "renders a not authorized response" do
      sign_in user
      user.reload
      get edit_admin_folder_url(baza), headers: inertia_headers
      expect(response).to have_http_status(:forbidden)
    end
  end

  describe "POST /create" do
    context "with valid parameters" do
      it "creates a new Folder" do
        sign_in admin
        admin.reload
        expect {
          post admin_folders_url, params: { folder: valid_attributes }, headers: inertia_headers
        }.to change(Folder, :count).by(1)
      end

      it "redirects to the created folder" do
        sign_in admin
        admin.reload
        post admin_folders_path, params: { folder: valid_attributes }, headers: inertia_headers
        expect(response).to redirect_to(admin_folder_url(Folder.last))
      end
    end

    context "with invalid parameters" do
      it "does not create a new Folder" do
        sign_in admin
        admin.reload
        expect {
          post admin_folders_url, params: { folder: invalid_attributes }, headers: inertia_headers
        }.to change(Folder, :count).by(0)
      end

      it "renders a the 'new' template)" do
        sign_in admin
        admin.reload
        post admin_folders_url, params: { folder: invalid_attributes }, headers: inertia_headers
        json_response = JSON.parse(response.body)
        expect(json_response["component"]).to eq("admin/folders/new")
      end
    end
  end

  describe "PATCH /update" do
    context "with valid parameters" do
      let(:new_attributes) {
        {
          name: "Inertia javascript",
          is_public: false
        }
      }

      it "updates the requested folder" do
        sign_in admin
        admin.reload
        folder = inertia
        patch admin_folder_url(folder), params: { folder: new_attributes }, headers: inertia_headers
        folder.reload
        expect(folder.is_public).to be false
        expect(folder.name).to eq("Inertia javascript")
        expect(folder.slug).to eq("inertia-javascript")
      end

      it "redirects to the folder" do
        sign_in admin
        admin.reload
        folder = inertia
        patch admin_folder_url(folder), params: { folder: new_attributes }, headers: inertia_headers
        folder.reload
        expect(response).to redirect_to(admin_folder_url(folder))
      end
    end

    context "with invalid parameters" do
      it "renders a response with 422 status (i.e. to display the 'edit' template)" do
        sign_in admin
        admin.reload
        folder = inertia
        patch admin_folder_url(folder), params: { folder: invalid_attributes }, headers: inertia_headers
        json_response = JSON.parse(response.body)
        expect(json_response["component"]).to eq("admin/folders/edit")
      end
    end
  end

  describe "DELETE /destroy" do
    it "destroys the requested folder" do
      sign_in admin
      admin.reload
      folder = Folder.create! valid_attributes
      expect {
        delete admin_folder_url(folder), headers: inertia_headers
      }.to change(Folder, :count).by(-1)
    end

    it "redirects to the folders list" do
      sign_in admin
      admin.reload
      folder = Folder.create! valid_attributes
      delete admin_folder_url(folder), headers: inertia_headers
      expect(response).to redirect_to(admin_folders_url)
    end
  end
end
