class AddFolderToArticles < ActiveRecord::Migration[8.1]
  def change
    add_column :articles, :folder_id, :bigint
    add_index :articles, :folder_id
  end
end
