# == Schema Information
#
# Table name: folders
#
#  id         :bigint           not null, primary key
#  ancestry   :string
#  is_public  :boolean          default(FALSE)
#  name       :string
#  slug       :string           not null
#  created_at :datetime         not null
#  updated_at :datetime         not null
#
# Indexes
#
#  index_folders_on_ancestry  (ancestry)
#  index_folders_on_slug      (slug) UNIQUE
#
FactoryBot.define do
  factory :folder do
    sequence(:name) { |n| "Folder #{n}" }
    is_public { false }

    trait :with_parent do
      parent { association :folder }
    end
  end
end
