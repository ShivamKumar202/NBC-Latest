exports.up = function(knex) {
  return knex.schema.createTable('volunteers', function(table) {
    table.increments('vol_id').unsigned().primary(); // AUTO_INCREMENT PRIMARY KEY

    table.integer('profession').unsigned().notNullable();
    table.integer('interests').unsigned().nullable();
    table.integer('user_id').unsigned().notNullable();

    table.boolean('is_deleted').defaultTo(false);
    table.timestamp('deleted_on').nullable().defaultTo(null);

    // Foreign key constraints
    table.foreign('profession').references('profession_id').inTable('professions').onDelete('RESTRICT');
    table.foreign('interests').references('interest_id').inTable('interests').onDelete('SET NULL');
    table.foreign('user_id').references('user_id').inTable('users').onDelete('CASCADE');

    // Indexes
    table.index('profession');
    table.index('interests');
    table.index('user_id');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('volunteers');
};
