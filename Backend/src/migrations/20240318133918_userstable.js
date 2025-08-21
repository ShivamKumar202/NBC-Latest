exports.up = function(knex) {
  return knex.schema.createTable('users', function(table) {
    table.increments('user_id').unsigned().primary();
    table.string('full_name', 255).notNullable();
    table.string('email', 255).notNullable();
    table.string('hash_password', 255).notNullable();
    table.string('mobile', 20).notNullable();
    table.datetime('dob').notNullable();
    table.string('gender', 100).notNullable();
    table.string('user_profile', 255).notNullable();
    table.string('contact_mode', 100).notNullable();
    table.integer('village').unsigned().notNullable();
    table.text('address_line1').notNullable();
    table.text('address_line2').nullable();
    table.string('pincode', 20).notNullable();
    table.string('state', 255).notNullable();
    table.text('about', 'longtext').nullable();
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').nullable();
    table.boolean('is_active').defaultTo(false);
    table.timestamp('activated_on').nullable();
    table.boolean('is_deleted').defaultTo(false);
    table.timestamp('deleted_on').nullable();

    table.foreign('village').references('vill_id').inTable('villages');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('users');
};
