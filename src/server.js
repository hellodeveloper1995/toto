const app = require('./app');

let server;
let port = 3000;

const startServer = async () => {
    server = app.listen(port, () => {
        console.log(`🚀 Server running on http://localhost:${port}`);
    });
};

startServer();
