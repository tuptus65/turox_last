require 'rails_helper'

RSpec.describe "Admin::Articles", type: :request do
  let(:admin) { User.find_by(name: "admin") }
  let(:user) { User.find_by(name: "first") }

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
      title: "test",
      content: "test",
      sandbox: true,
      folder_id: inertia.id
    }
  }

  let(:invalid_attributes) {
    {
      title: "",
      content: "",
      sandbox: true
    }
  }

  describe "GET /index" do
    it "renders a successful response" do
      sign_in admin
      admin.reload
      get admin_articles_url, headers: inertia_headers
      expect(response).to have_http_status(:success)
      json_response = JSON.parse(response.body)
      expect(json_response["component"]).to eq("admin/articles/index")
    end
  end

  describe "GET /new" do
    it "renders a successful response" do
      sign_in user
      user.reload
      get new_admin_article_url, headers: inertia_headers
      expect(response).to have_http_status(:success)
      json_response = JSON.parse(response.body)
      expect(json_response["component"]).to eq("admin/articles/new")
    end
  end

  describe "GET /edit" do
    it "renders a successful response" do
      article = Article.where(user: user, sandbox: true).first
      sign_in user
      user.reload
      get edit_admin_article_url(article), headers: inertia_headers
      expect(response).to have_http_status(:success)
      json_response = JSON.parse(response.body)
      expect(json_response["component"]).to eq("admin/articles/edit")
    end
  end

  describe "POST /create" do
    context "with valid parameters" do
      it "creates a new Article" do
        sign_in user
        user.reload
        expect {
          post admin_articles_url, params: { article: valid_attributes }, headers: inertia_headers
        }.to change(Article, :count).by(1)
      end

      it "redirects to the article folder" do
        sign_in user
        user.reload
        post admin_articles_url, params: { article: valid_attributes }, headers: inertia_headers
        expect(response).to redirect_to(admin_folder_url(Article.last.folder))
      end
    end

    context "with invalid parameters" do
      it "does not create a new Article" do
        sign_in user
        user.reload
        expect {
          post admin_articles_url, params: { article: invalid_attributes }, headers: inertia_headers
        }.to change(Article, :count).by(0)
      end

      it "renders a response with 422 status (i.e. to display the 'new' template)" do
        sign_in user
        user.reload
        post admin_articles_url, params: { article: invalid_attributes }, headers: inertia_headers
        json_response = JSON.parse(response.body)
        expect(json_response["component"]).to eq("admin/articles/new")
      end
    end
  end

  describe "PATCH /update" do
    let(:article) { Article.where(user: user, sandbox: true).first }
    context "with valid parameters" do
      let(:new_attributes) {
        {
          title: article.title,
          content: article.content,
          sandbox: false
        }
      }

      it "updates the requested article" do
        sign_in user
        user.reload
        patch admin_article_url(article), params: { article: new_attributes }, headers: inertia_headers
        article.reload
        expect(article.sandbox).to be false
      end

      it "redirects to the article" do
        sign_in user
        user.reload
        patch admin_article_url(article), params: { article: new_attributes }, headers: inertia_headers
        article.reload
        expect(response).to redirect_to(admin_folder_url(article.folder))
      end
    end

    context "with invalid parameters" do
      it "renders a response with 422 status (i.e. to display the 'edit' template)" do
        sign_in user
        user.reload
        patch admin_article_url(article), params: { article: invalid_attributes }, headers: inertia_headers
        json_response = JSON.parse(response.body)
        expect(json_response["component"]).to eq("admin/articles/edit")
      end
    end
  end

  describe "DELETE /destroy" do
    it "destroys the requested article" do
      article = Article.create! valid_attributes.merge(user: user)
      sign_in user
      user.reload
      expect {
        delete admin_article_url(article), headers: inertia_headers
      }.to change(Article, :count).by(-1)
    end

    it "redirects to the articles list" do
      article = Article.create! valid_attributes.merge(user: user)
      sign_in user
      user.reload
      delete admin_article_url(article), headers: inertia_headers
      expect(response).to redirect_to(admin_articles_url)
    end
  end
end
