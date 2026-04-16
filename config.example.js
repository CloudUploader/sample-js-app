// CloudUploader Configuration Example
// Copy this file to config.js and update with your credentials

module.exports = {
  // Your CloudUploader API Key
  apiKey: 'your-api-key-here',
  
  // CloudUploader backend URL
  baseUrl: 'http://localhost:8080',
  
  // Cloud storage target (r2, s3, azure, minio, gcs)
  storage: 'r2',
  
  // Maximum parallel uploads
  maxParallelUploads: 5,
  
  // Maximum retry attempts with exponential backoff
  maxRetries: 3,
  
  // Request timeout in milliseconds
  timeout: 30000,
};
