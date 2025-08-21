exports.up = function(knex) {
  return knex.schema.createTable('event_participants', function(table) {
    table.increments('id').unsigned().primary();
    table.string('name', 255).notNullable();
    table.string('email', 255).notNullable();
    table.string('contact', 255).notNullable();
    table.boolean('isDeleted').defaultTo(false);
    table.boolean('isActive').defaultTo(true);
    table.timestamp('addedOn').defaultTo(knex.fn.now()).nullable();
    table.timestamp('deletedOn').nullable();
    table.integer('event_id').unsigned().nullable();
    table.integer('user_id').unsigned().nullable();
    table.boolean('attended').defaultTo(false);
    table.string('attendence_time', 255).nullable();
    table.string('uploads', 255).nullable();
    table.string('certificate_no', 50).nullable();

    table.foreign('event_id').references('eventId').inTable('events').onDelete('CASCADE');
    table.foreign('user_id').references('user_id').inTable('users').onDelete('SET NULL');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('event_participants');
};
