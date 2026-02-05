const dotenv = require('dotenv');
const app = require('./app');
const connectDB = require('./config/db');
const configurePassport = require('./config/passport');

dotenv.config();

configurePassport();

const PORT = process.env.PORT || 4000;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
};

startServer();
