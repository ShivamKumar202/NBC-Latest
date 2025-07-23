exports.up = function(knex) {
  return knex.schema.createTable('event_images', function(table) {
    table.increments('image_id').unsigned().primary();
    table.string('name', 255).notNullable();
    table.integer('event_id').unsigned().notNullable();
    table.boolean('isdeleted').notNullable().defaultTo(false);
    table.boolean('isactivated').nullable();
    table.dateTime('deletedOn').nullable();
    table.timestamp('activatedOn').notNullable().defaultTo(knex.fn.now());

    table.foreign('event_id')
         .references('eventId')
         .inTable('events')
         .onDelete('CASCADE');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('event_images');
};
