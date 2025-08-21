exports.up = function(knex) {
  return knex.schema.createTable('blood_requirement', function(table) {
    table.increments('req_id').unsigned().primary();
    table.string('name', 255).notNullable();
    table.string('email', 255).notNullable();
    table.string('contact', 255).notNullable();
    table.string('blood_type', 255).notNullable();
    table.string('location', 255).nullable();
    table.text('description', 'longtext');
    table.date('req_date').notNullable();

    table.boolean('isDeleted').defaultTo(false);
    table.boolean('isActivated').defaultTo(false);
    table.dateTime('deletedOn').nullable();
    table.dateTime('activatedOn').defaultTo(knex.fn.now());

    table.boolean('isApproved').defaultTo(false);
    table.date('approvedOn').nullable();
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('blood_requirement');
};
