class CreateFolders < ActiveRecord::Migration[8.1]
  def change
    create_table :folders do |t|
      t.string :name
      t.string :ancestry
      t.string :slug, null: false
      t.boolean :is_public, default: false

      t.timestamps
    end
    add_index :folders, :ancestry
    add_index :folders, :slug, unique: true
  end
end
