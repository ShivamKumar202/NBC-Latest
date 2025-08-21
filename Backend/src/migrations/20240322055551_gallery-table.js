exports.up = function(knex) {
  return knex.schema.createTable('galleryImages', function(table) {
    table.increments('image_id').primary(); // AUTO_INCREMENT PRIMARY KEY

    table.string('title', 255).notNullable();
    table.text('description').nullable();
    table.string('image_url', 255).notNullable();

    table.dateTime('uploaded_at').defaultTo(knex.fn.now());
    table.integer('uploaded_by').unsigned().notNullable();

    table.boolean('is_approved').defaultTo(false);
    table.dateTime('approved_on').nullable();

    table.boolean('is_deleted').defaultTo(false);
    table.dateTime('deleted_on').nullable();

    table.boolean('is_delete_requested').defaultTo(false);
    table.integer('category_id').unsigned().nullable();

    // Foreign Key: uploaded_by → users.user_id
    table.foreign('uploaded_by')
      .references('user_id')
      .inTable('users')
      .onDelete('CASCADE');

    // Foreign Key: category_id → gallery_categories.id
    table.foreign('category_id')
      .references('id')
      .inTable('gallery_categories')
      .onDelete('SET NULL');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('galleryImages');
};
