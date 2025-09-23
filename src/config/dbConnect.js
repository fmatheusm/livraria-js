import mongoose from 'mongoose';

async function connectDatabase() {
    mongoose.connect('')

    return mongoose.connection;
}

export default connectDatabase;
