export default () => ({
    app: {
        env: process.env.NODE_ENV,
        port: parseInt(process.env.PORT!, 10)
    },
    database: {
        mongoUri: process.env.MONGO_URI
    }
});