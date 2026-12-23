import { Model, DataTypes } from "sequelize";

class User extends Model {
    static init(sequelize) {
        super.init(
            {
                id: {
                    type: DataTypes.UUID,
                    defaultValue: DataTypes.UUIDV4,
                    primaryKey: true,
                },
                name: DataTypes.STRING,
                email: {
                    type: DataTypes.STRING,
                    allowNull: false,
                    unique: true,
                },
                password_hash: {
                    type: DataTypes.STRING,
                    allowNull: true,
                },
                google_id: {
                    type: DataTypes.STRING,
                    allowNull: true,
                    unique: true,
                },
                admin: {
                    type: DataTypes.BOOLEAN,
                    allowNull: false,
                    defaultValue: false,
                },
            },
            {
                sequelize,
                tableName: "users",
            },
        );
        return this;
    }
}

export default User;