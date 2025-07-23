exports.up = function(knex) {
  return knex.schema.createTable('skilled_persons', function(table) {
    table.increments('person_id').unsigned().primary(); 

    table.integer('profession').unsigned().notNullable();
    table.integer('interests').unsigned().nullable();
    table.integer('user_id').unsigned().notNullable();

    table.boolean('is_deleted').defaultTo(false);
    table.timestamp('deleted_on').nullable().defaultTo(null);

    table.foreign('user_id').references('user_id').inTable('users').onDelete('CASCADE');
    table.foreign('profession').references('profession_id').inTable('professions').onDelete('RESTRICT');
    table.foreign('interests').references('interest_id').inTable('interests').onDelete('SET NULL');

    table.index('user_id');
    table.index('profession');
    table.index('interests');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('skilled_persons');
};
