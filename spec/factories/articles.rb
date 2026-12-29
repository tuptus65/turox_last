# == Schema Information
#
# Table name: articles
#
#  id         :bigint           not null, primary key
#  content    :text
#  sandbox    :boolean          default(TRUE)
#  slug       :string           not null
#  title      :string           not null
#  created_at :datetime         not null
#  updated_at :datetime         not null
#  folder_id  :bigint
#  user_id    :bigint
#
# Indexes
#
#  index_articles_on_folder_id  (folder_id)
#  index_articles_on_slug       (slug) UNIQUE
#  index_articles_on_user_id    (user_id)
#
FactoryBot.define do
  find_user = ->(trait_name) {
    attrs = FactoryBot.attributes_for(:user, trait_name)
    User.find_by(name: attrs[:name]) || FactoryBot.create(:user, trait_name)
  }

  factory :article do
    sequence(:title) do
      Faker::Config.locale = "pl"
      Faker::Book.title
    end
    sequence(:content) do
      Faker::Config.locale = "pl"
      paragraphs = (1..4).map do
        p = Faker::Lorem.paragraph(
          sentence_count: 10,
          supplemental: true,
          random_sentences_to_add: 5
        )
        "<p>#{p}</p>"
      end

      paragraphs.join("\n")
    end
    sandbox { true }
    user_id { "" }

    trait :first_first do
      user { find_user.call(:first) }
    end

    trait :first_second do
      sandbox { false }
      user { find_user.call(:first) }
    end

    trait :second_first do
      user { find_user.call(:second) }
    end

    trait :second_second do
      sandbox { false }
      user { find_user.call(:second) }
    end
  end
end
