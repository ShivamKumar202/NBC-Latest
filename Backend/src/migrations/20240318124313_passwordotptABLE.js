exports.up = function(knex) {
  return knex.schema.createTable('password_otp', function(table) {
    table.increments('otp_id').unsigned().primary(); 

    table.integer('otp').notNullable(); 
    table.dateTime('expiry_date').notNullable();
    table.boolean('is_otp_used').notNullable().defaultTo(false);

    table.integer('user_id').unsigned().notNullable();
    table.timestamp('created_at').notNullable().defaultTo(knex.fn.now());

    table.foreign('user_id').references('user_id').inTable('users').onDelete('CASCADE');

    table.index('user_id');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('password_otp');
};
