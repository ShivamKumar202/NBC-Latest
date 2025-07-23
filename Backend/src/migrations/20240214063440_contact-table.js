exports.up = function(knex) {
  return knex.schema.createTable('contact', function(table) {
    table.increments('contactId').unsigned().primary();
    table.string('name', 255).nullable();
    table.string('email', 255).notNullable(); 
    table.text('subject').notNullable();
    table.string('phone', 255).notNullable();
    table.text('description').nullable();
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('contact');
};