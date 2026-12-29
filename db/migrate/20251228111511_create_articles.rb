class CreateArticles < ActiveRecord::Migration[8.1]
  def change
    create_table :articles do |t|
      t.string :title, null: false
      t.text :content
      t.boolean :sandbox, default: true
      t.bigint :user_id
      t.string :slug, null: false

      t.timestamps
    end

    add_index :articles, :slug, unique: true
    add_index :articles, :user_id
  end
end
