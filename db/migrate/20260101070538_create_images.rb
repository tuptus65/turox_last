class CreateImages < ActiveRecord::Migration[8.1]
  def change
    create_table :images do |t|
      t.string :name, null: false
      t.string :alt_text
      t.bigint :folder_id
      t.string :slug
      t.bigint :user_id
      t.jsonb :metadata, default: {}, null: false

      t.timestamps
    end
    add_index :images, :folder_id
    add_index :images, :slug
    add_index :images, :user_id
    add_index :images, :metadata, using: :gin
  end
end
