import mongoose from 'mongoose';

async function connectDatabase() {
    mongoose.connect('mongodb+srv://maistheus_db:pwd123@livraria.yv1tm8f.mongodb.net/livraria?retryWrites=true&w=majority&appName=livraria')

    return mongoose.connection;
}

export default connectDatabase;
