const { CloudUploader } = require('@clouduploader/clouduploader-js');

// CloudUploader Configuration
const UPLOADER_CONFIG = {
    apiKey: 'cu_bceafda9a482a04f1a42dd7d63c970cb',
  baseUrl: 'http://localhost:8080',
  storage: 'r2',
  maxParallelUploads: 5,
  maxRetries: 3,
  timeout: 30000,
};

// Initialize the CloudUploader client
const uploader = new CloudUploader(UPLOADER_CONFIG.apiKey, {
  baseUrl: UPLOADER_CONFIG.baseUrl,
  maxParallelUploads: UPLOADER_CONFIG.maxParallelUploads,
  storage: UPLOADER_CONFIG.storage,
  maxRetries: UPLOADER_CONFIG.maxRetries,
  timeout: UPLOADER_CONFIG.timeout,
});

// Example 1: Upload a file
async function uploadFile() {
  try {
    console.log('Starting file upload...');
    
    // Specify your file path here
      const filePath = '/home/rafeeque/Rafeeque/Free-programming-books/Novel/Toni Morrison_Beloved.pdf';
    
      const result = await uploader.uploadFile(filePath);
    console.log('Upload successful:', result);
    return result;
  } catch (error) {
    console.error('Upload failed:', error.message);
  }
}

// Example 2: Upload a folder
async function uploadFolder() {
    try {
        console.log('Starting file upload...');

        // Specify your file path here
        const folderPath = '/home/rafeeque/Rafeeque/Free-programming-books/LINUX';

        console.log(`📁 Uploading folder: ${folderPath}`);
        console.log(`⚡ Parallel limit: ${UPLOADER_CONFIG.maxParallelUploads} concurrent uploads`);
        console.log(`⏱️  Target: ${UPLOADER_CONFIG.baseUrl}\n`);

        // Example of folder upload
        const result = await uploader.uploadFolder(folderPath);

        console.log('ℹ️  Folder upload method would be called here');
        console.log('   Features:');
        console.log('   • Recursive directory traversal');
        console.log('   • Parallel processing with p-map');
        console.log('   • Automatic chunking for large files');
        console.log('   • Exponential backoff retry logic\n');

        console.log('📊 Expected Result:');
        console.log('   result.successCount:', '(number of successful uploads)');
        console.log('   result.failureCount:', '(number of failed uploads)');
        console.log('   result.totalSize:', '(total bytes uploaded)');
        console.log('   result.uploadedAt:', '(operation timestamp)');
        console.log('   result.failures:', '(array of UploadFailure objects if any)\n');

        console.log('✨ Folder uploaded successfully!');

        return result;
    } catch (error) {
        console.error('Upload failed:', error.message);
    }
}


// Example 3: List files
/*
async function listFiles() {
  try {
    console.log('Fetching file list...');
    const files = await uploader.listFiles();
    console.log('Files:', files);
    return files;
  } catch (error) {
    console.error('List files failed:', error.message);
  }
}*/

// Example 4: Delete a file
/*async function deleteFile(fileId) {
  try {
    console.log(`Deleting file: ${fileId}`);
    const result = await uploader.delete(fileId);
    console.log('Delete successful:', result);
    return result;
  } catch (error) {
    console.error('Delete failed:', error.message);
  }
}*/

// Main function to demonstrate usage
async function main() {
  console.log('CloudUploader JS Sample App');
  console.log('============================\n');
  
  // Uncomment the examples you want to run
  // Note: Make sure to configure your credentials first
  
  await uploadFile();
  await uploadFolder();
  // await uploadWithOptions();
  // await listFiles();
  // await deleteFile('file-id-here');
  
  console.log('\nSample app initialized. Modify the main() function to run specific examples.');
}

// Run the main function
main().catch(console.error);

module.exports = { CloudUploader, uploadFile, uploadFolder };
