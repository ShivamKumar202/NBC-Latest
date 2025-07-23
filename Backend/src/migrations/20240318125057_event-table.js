exports.up = function(knex) {
  return knex.schema.createTable('events', function(table) {
    table.increments('eventId').unsigned().primary(); 

    table.string('title', 255).notNullable();
    table.text('description').notNullable();
    table.string('contact', 255).notNullable();
    table.string('thumbnail', 255).notNullable();

    table.string('startDateTime', 255).nullable();
    table.string('endDateTime', 255).nullable();

    table.string('organiser', 255).nullable();
    table.string('organiserId', 255).notNullable();

    table.boolean('isdeleted').nullable();
    table.boolean('isactivated').nullable();

    table.dateTime('deletedOn').nullable();
    table.dateTime('activatedOn').nullable();

    table.string('location', 255).notNullable();
    table.boolean('isRecurring').defaultTo(false);
    table.integer('maxParticipants').nullable();
    table.boolean('allowParticipants').nullable();
    table.boolean('requireUpload').nullable();

    table.integer('categoryId').unsigned().nullable();
    table.string('eventType', 255).notNullable();

    table.foreign('categoryId').references('category_id').inTable('event_category').onDelete('SET NULL');

    table.index('categoryId', 'fk_categoryId');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('events');
};
