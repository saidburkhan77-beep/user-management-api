import { connect } from 'mongoose'
import { config } from 'dotenv'
config()

export async function connectDB() {
    try {
    await connect(process.env.MONGO_URL)
    } catch (error) {
        console.log('Error is on config url mongo',error);
    }
}