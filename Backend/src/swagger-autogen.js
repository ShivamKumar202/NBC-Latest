const swaggerAutogen = require("swagger-autogen")();

const doc = {
    info: {
        title: "Nangal By Cycle API Docs",
        description: "Auto-generated documentation for all APIs",
    },
    tags: [
    { name: 'Auth', description: 'User registration, login, authentication' },
    { name: 'Users', description: 'User management APIs' },
    { name: 'Master Data', description: 'Villages, professions, interests, categories' },
    { name: 'Volunteers', description: 'Volunteer CRUD and operations' },
    { name: 'Members', description: 'Skilled person/member CRUD' },
    { name: 'Blood Donors', description: 'Blood donor CRUD' },
    { name: 'Contact', description: 'Contact form & request management' },
    { name: 'Events', description: 'Event CRUD, thumbnails, approvals' },
    { name: 'Event Participants', description: 'Event participation & certificates' },
    { name: 'News', description: 'News CRUD & publishing system' },
    { name: 'Blogs', description: 'Blog CRUD & publishing system' },
    { name: 'Comments', description: 'General comments (not blog/news)' },
    { name: 'FAQ', description: 'Frequently asked questions CRUD' },
    { name: 'Gallery', description: 'Gallery image uploads & approval' },
    { name: 'Social Media', description: 'Links & social media management' },
    { name: 'Audit Logs', description: 'User & system activity logs' },
    { name: 'Heroes', description: 'Nangal Heroes listing and management' },
    { name: 'Blood Requirement', description: 'Blood requirement posting system' },
    { name: 'Feedback', description: 'User feedback system' },
    { name: 'Specialized Skills', description: 'Person specialized skill mappings' },
    { name: 'Guest Users', description: 'Guest user registration system' },
],
    host: 'localhost:5000',
    schemes: ['http', 'https'],

    securityDefinitions: {
        BearerAuth: {
            type: "apiKey",
            in: "header",
            name: "Authorization",
            description: "Add JWT token like: Bearer <token>",
        },
    },
};

const outputFile = "./swagger-output.json";

// IMPORTANT: Your main routes file
const endpointsFiles = ["../src/router/router.js"];

swaggerAutogen(outputFile, endpointsFiles, doc);
