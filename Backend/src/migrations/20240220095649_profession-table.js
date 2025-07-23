exports.up = function(knex) {
  return knex.schema.createTable('professions', function(table) {
    table.increments('profession_id').unsigned().primary(); // AUTO_INCREMENT PRIMARY KEY
    table.string('profession_name', 255).notNullable().unique(); // UNIQUE
    table.timestamp('created_at').notNullable().defaultTo(knex.fn.now()); // DEFAULT CURRENT_TIMESTAMP
    table.boolean('is_deleted').defaultTo(false); // TINYINT(1) DEFAULT 0
    table.timestamp('deleted_on').nullable().defaultTo(null); // Can be NULL
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('professions');
};