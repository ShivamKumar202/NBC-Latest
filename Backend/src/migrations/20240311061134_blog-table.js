exports.up = function(knex) {
  return knex.schema.createTable('blogs', function(table) {
    table.increments('blog_id').primary(); 

    table.string('title', 255).notNullable();
    table.text('content').nullable();

    table.integer('author').unsigned().nullable();
    table.foreign('author').references('user_id').inTable('users').onDelete('SET NULL');

    table.string('thumbnail_url', 255).notNullable();

    table.dateTime('publish_date').nullable();
    table.boolean('is_published').defaultTo(false);
    table.dateTime('published_on').nullable();

    table.boolean('is_approved').defaultTo(false);
    table.dateTime('approved_on').nullable();

    table.dateTime('updated_at').nullable();

    table.boolean('is_deleted').defaultTo(false);
    table.dateTime('deleted_on').nullable();

    table.dateTime('created_on').defaultTo(knex.fn.now());

    table.boolean('is_delete_requested').defaultTo(false);

    table.string('meta_title', 255).nullable();
    table.text('meta_description').nullable();
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('blogs');
};
