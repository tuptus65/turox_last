class CreateDevices < ActiveRecord::Migration[8.1]
  def change
    create_table :devices do |t|
      t.string :visitor_id
      t.string :zombie_token

      t.timestamps
    end
    add_index :devices, :visitor_id
    add_index :devices, :zombie_token
  end
end
