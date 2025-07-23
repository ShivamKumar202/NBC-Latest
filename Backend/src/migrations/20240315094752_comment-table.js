exports.up = function(knex) {
  return knex.schema.createTable('blog_comments', function(table) {
    table.increments('comment_id').primary(); 

    table.text('content').notNullable();
    table.string('author_name', 255).notNullable();
    table.string('author_email', 255).notNullable();

    table.integer('blog_id').unsigned().notNullable();
    table.integer('parent_id').unsigned().nullable();

    table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());
    table.timestamp('updated_at').nullable().defaultTo(null);

    table.foreign('blog_id').references('blog_id').inTable('blogs').onDelete('CASCADE');

    table.foreign('parent_id').references('comment_id').inTable('blog_comments').onDelete('SET NULL');

    table.index('blog_id');
    table.index('parent_id');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('blog_comments');
};
