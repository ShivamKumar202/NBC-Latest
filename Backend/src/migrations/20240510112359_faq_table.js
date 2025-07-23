
exports.up = function(knex) {
  return knex.schema.createTable('faq', function(table) {
    table.increments('faqId').primary(); 

    table.string('question', 255).notNullable();
    table.text('answer');

    table.integer('createdBy').unsigned().nullable();
    table.boolean('isApproved').nullable();
    table.boolean('isdeleted').nullable();
    table.dateTime('deletedOn').nullable();
    table.boolean('isUpdated').nullable();
    table.dateTime('updatedOn').nullable();

    table.index('createdBy');

    table.foreign('createdBy')
      .references('user_id')
      .inTable('users')
      .onDelete('SET NULL'); 
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('faq');
};