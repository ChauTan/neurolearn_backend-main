import mongoose, { ConnectOptions, Error } from 'mongoose';

mongoose.set('strictQuery', true);

export const connectDB = (MONGODB_URI: string) => {
    const DB_NAME = process.env.DB_NAME || "neurolearn"; // 👈 ép dùng DB neurolearn

    // connected
    mongoose.connection.on('connected', () => {
        console.log('🔥 MongoDB database connection established successfully');
        console.log('📌 Using DB:', mongoose.connection.db.databaseName);
    });

    // reconnected
    mongoose.connection.on('reconnected', () => {
        console.log('🔄 Mongo Connection Reestablished');
    });

    // error
    mongoose.connection.on('error', (error: Error) => {
        console.log('❌ MongoDB connection error:');
        console.log(`Mongo Connection ERROR: ${error}`);
    });

    // close
    mongoose.connection.on('close', () => {
        console.log('⚠️ Mongo Connection Closed...');
    });

    // disconnected
    mongoose.connection.on('disconnected', () => {
        console.log('⚠️ MongoDB disconnected. Trying to reconnect...');

        setTimeout(() => {
            mongoose.connect(MONGODB_URI, {
                dbName: DB_NAME,
                socketTimeoutMS: 3000,
                connectTimeoutMS: 3000
            } as ConnectOptions);
        }, 3000);
    });

    // graceful shutdown
    process.on('SIGINT', async () => {
        try {
            await mongoose.connection.close();
            console.log('🔌 MongoDB connection closed due to app termination');
            process.exit(0);
        } catch (err) {
            console.error('❌ Error during MongoDB disconnection:', err);
            process.exit(1);
        }
    });

    // 👉 connect 1 lần duy nhất + ép dbName = neurolearn
    return mongoose.connect(MONGODB_URI, {
        dbName: DB_NAME
    } as ConnectOptions);
};

export default connectDB;
