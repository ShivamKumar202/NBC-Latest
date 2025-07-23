exports.up = function(knex) {
  return knex.schema.createTable('feedback', function(table) {
    table.increments('id').unsigned().primary();
    table.string('name', 255).nullable();
    table.string('email', 255).notNullable();
    table.string('contact', 255).notNullable();
    table.text('description').nullable();
    table.integer('stars').notNullable();
    table.dateTime('addedOn').nullable();
    table.boolean('isDeleted').defaultTo(false);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('feedback');
};
