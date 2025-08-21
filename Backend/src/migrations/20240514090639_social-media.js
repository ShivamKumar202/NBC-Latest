exports.up = function(knex) {
  return knex.schema.createTable('socialMedia', function(table) {
    table.increments('accId').primary(); 

    table.string('google', 255).nullable();
    table.string('linkedin', 255).nullable();
    table.string('youtube', 255).nullable();
    table.string('twitter', 255).nullable();
    table.string('facebook', 255).nullable();
    table.integer('userId').unsigned().nullable();
    table.string('instagram', 255).nullable();

    table.foreign('userId').references('user_id').inTable('users').onDelete('SET NULL');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('socialMedia');
};
