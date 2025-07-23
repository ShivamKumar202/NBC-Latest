exports.up = function(knex) {
  return knex.schema.createTable('villages', function(table) {
    table.increments('vill_id').unsigned().primary(); 
    table.string('village_name', 255).notNullable().unique(); 
    table.timestamp('created_at').notNullable().defaultTo(knex.fn.now()); 
    table.boolean('is_deleted').defaultTo(false); 
    table.timestamp('deleted_on').nullable().defaultTo(null); 
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('villages');
};
