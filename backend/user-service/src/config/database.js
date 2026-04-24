const { Sequelize } = require('sequelize');
require('dotenv').config();

// ඔයාගේ MySQL settings එකට match වෙන විදියට
const sequelize = new Sequelize(
    process.env.DB_NAME || 'user_db',
    process.env.DB_USER || 'root',
    '', // Empty password - මේක try කරන්න
    {
        host: 'localhost',
        port: 3307,  // Direct port එක set කරන්න
        dialect: 'mysql',
        logging: console.log,  // SQL queries බලන්න temporary
        pool: {
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 10000
        }
    }
);

const connectDB = async () => {
    try {
        // Test connection without database selection first
        const testConnection = new Sequelize('', 'root', '', {
            host: 'localhost',
            port: 3307,
            dialect: 'mysql',
        });
        
        await testConnection.authenticate();
        console.log('✅ MySQL server connection successful!');
        
        // Create database if not exists
        await testConnection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'user_db'}\``);
        console.log(`✅ Database '${process.env.DB_NAME || 'user_db'}' ready`);
        
        // Now connect to the specific database
        await sequelize.authenticate();
        console.log('✅ Connected to database successfully!');
        
        // Sync models
        await sequelize.sync({ alter: true });
        console.log('✅ Tables synced successfully');
        
    } catch (error) {
        console.error('❌ Database connection error:', error.message);
        console.log('\n🔧 Please check:');
        console.log('1. MySQL is running on port 3307');
        console.log('2. Username is "root"');
        console.log('3. Password is empty');
        console.log('4. Run: mysql -u root -P 3307 -h localhost');
        process.exit(1);
    }
};

module.exports = { sequelize, connectDB };