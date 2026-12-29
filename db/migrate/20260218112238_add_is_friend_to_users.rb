class AddIsFriendToUsers < ActiveRecord::Migration[8.1]
  def change
    add_column :users, :is_friend, :boolean, default: false
  end
end
