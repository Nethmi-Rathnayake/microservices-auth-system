const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
    process.env.DB_NAME || 'auth_db',
    process.env.DB_USER || 'root',
    '', // Empty password
    {
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT) || 3307,
        dialect: 'mysql',
        logging: false,
        pool: {
            max: 10,
            min: 0,
            acquire: 30000,
            idle: 10000
        }
    }
);

const connectDB = async () => {
    try {
        // Create database if not exists
        await sequelize.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'auth_db'}\``);
        console.log(`✅ Database '${process.env.DB_NAME || 'auth_db'}' ready`);
        
        await sequelize.authenticate();
        console.log('✅ Auth Service MySQL connected successfully!');
        console.log(`📊 Connection: ${process.env.DB_USER}@${process.env.DB_HOST}:${process.env.DB_PORT}`);
        
        await sequelize.sync({ alter: true });
        console.log('✅ Auth Service tables synced successfully');
        
    } catch (error) {
        console.error('❌ Auth Service Database error:', error.message);
        process.exit(1);
    }
};

module.exports = { sequelize, connectDB };