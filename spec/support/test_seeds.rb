# frozen_string_literal: true

module TestSeeds
  def self.seed
    FactoryBot.create(:user, :root)   # roles_mask: 1
    FactoryBot.create(:user, :admin)  # roles_mask: 2
    FactoryBot.create(:user, :first)  # roles_mask: 4
    FactoryBot.create(:user, :second) # roles_mask: 4

    # 20 dodatkowych użytkowników (wykorzystają sekwencje name i email)
    FactoryBot.create_list(:user, 20)
    # Foldery - Drzewo 1
    root1 = FactoryBot.create(:folder, name: "Baza Wiedzy")
    f1_l1 = FactoryBot.create(:folder, name: "Ruby on Rails", parent: root1)
    FactoryBot.create(:folder, name: "Pundit & Auth", parent: f1_l1)
    FactoryBot.create(:folder, name: "Inertia JS", parent: f1_l1)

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
end
