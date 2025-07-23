exports.up = function(knex) {
  return knex.schema.createTable('donors', function(table) {
    table.increments('donor_id').unsigned().primary(); 
    table.string('blood_type', 10).notNullable();
    table.text('medical_history').nullable();
    table.integer('user_id').unsigned().notNullable();
    table.boolean('is_deleted').defaultTo(false);
    table.timestamp('deleted_on').nullable().defaultTo(null);

    table.foreign('user_id').references('user_id').inTable('users').onDelete('CASCADE');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('donors');
};
