exports.up = function(knex) {
  return knex.schema.createTable('interests', function(table) {
    table.increments('interest_id').unsigned().primary(); // AUTO_INCREMENT PRIMARY KEY
    table.string('interest', 255).notNullable();
    table.timestamp('created_at').notNullable().defaultTo(knex.fn.now()); // DEFAULT CURRENT_TIMESTAMP
    table.boolean('is_deleted').notNullable().defaultTo(false); // TINYINT(1) DEFAULT 0
    table.dateTime('deleted_on').nullable().defaultTo(null); // DATETIME NULL
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('interests');
};
