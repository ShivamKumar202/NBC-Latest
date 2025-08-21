exports.up = function(knex) {
  return knex.schema.createTable('user_roles', function(table) {
    table.integer('role_id').unsigned().notNullable();
    table.integer('user_id').unsigned().notNullable();

    table.boolean('is_deleted').notNullable().defaultTo(false);
    table.dateTime('deleted_on').nullable().defaultTo(null);

    // Foreign key constraints
    table.foreign('role_id').references('role_id').inTable('roles').onDelete('RESTRICT');
    table.foreign('user_id').references('user_id').inTable('users').onDelete('CASCADE');

    // Indexes
    table.index('role_id');
    table.index('user_id');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('user_roles');
};
