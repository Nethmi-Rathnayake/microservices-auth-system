const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

// UserProfile table එක define කරනවා
const UserProfile = sequelize.define('UserProfile', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        comment: 'Primary key'
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        comment: 'User ID from Auth Service'
    },
    name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            len: [2, 100]  // අවම 2 character, උපරිම 100 character
        }
    },
    email: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true  // email format එක check කරනවා
        }
    },
    created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    updated_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'user_profiles',  // table name එක
    timestamps: false,           // automatic timestamps එක off කරනවා
    underscored: true            // snake_case use කරනවා
});

module.exports = UserProfile;