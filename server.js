import 'dotenv/config';
import app from './app.js';

const PORT = process.env.PORT || 3000;
const mode = process.env.NODE_ENV || 'development'; // Fallback to development

app.listen(PORT, () => {
  console.log(`🚀 Secure Server running in ${mode} mode on port ${PORT}`);
});