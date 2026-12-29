
if Rails.env.development?
  require 'factory_bot_rails'
  FactoryBot.create(:user, :root)
  FactoryBot.create(:user, :admin)
  FactoryBot.create(:user, :first)
  FactoryBot.create(:user, :second)

  # Foldery - Drzewo 1
  root1 = FactoryBot.create(:folder, name: "Baza Wiedzy", is_public: true)
  f1_l1 = FactoryBot.create(:folder, name: "Ruby on Rails", parent: root1, is_public: true)
  FactoryBot.create(:folder, name: "Pundit & Auth", parent: f1_l1, is_public: true)
  FactoryBot.create(:folder, name: "Inertia JS", parent: f1_l1, is_public: true)

  # Foldery - Drzewo 2
  root2 = FactoryBot.create(:folder, name: "Projekty")
  f2_l1 = FactoryBot.create(:folder, name: "Turox CMS", parent: root2)
  FactoryBot.create(:folder, name: "Backlog", parent: f2_l1)

  FactoryBot.create(:article, :first_first, folder: f1_l1)
  FactoryBot.create(:article, :first_second, folder: root1)
  FactoryBot.create(:article, :second_first)
  FactoryBot.create(:article, :second_second, folder: root2)

  FactoryBot.create(:image, :zachod, folder: root1)
  FactoryBot.create(:image, :noc, folder: root1)
end
