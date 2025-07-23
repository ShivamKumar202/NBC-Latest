
exports.up = function(knex) {
  return knex.schema.createTable('news', function(table) {
    table.increments('news_id').unsigned().primary();
    table.string('title', 255).notNullable();
    table.text('content');
    table.integer('author').unsigned().nullable();
    table.string('thumbnail_url', 255).notNullable();
    table.datetime('publish_date').nullable();
    table.boolean('is_published').defaultTo(false);
    table.datetime('published_on').nullable();
    table.boolean('is_approved').defaultTo(false);
    table.datetime('approved_on').nullable();
    table.datetime('updated_at').nullable();
    table.boolean('is_deleted').defaultTo(false);
    table.datetime('deleted_on').nullable();
    table.timestamp('created_on').defaultTo(knex.fn.now()).nullable();
    table.boolean('is_delete_requested').defaultTo(false);

    table.foreign('author').references('user_id').inTable('users');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('news');
};