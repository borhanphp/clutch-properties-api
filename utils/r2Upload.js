const { PutObjectCommand, DeleteObjectCommand } = require('@aws-sdk/client-s3');
const { Upload } = require('@aws-sdk/lib-storage');
const { r2Client, bucketName, publicUrl } = require('../config/cloudflare');
const crypto = require('crypto');
const path = require('path');

/**
 * Upload a single file to Cloudflare R2
 * @param {Buffer} fileBuffer - File buffer
 * @param {string} originalName - Original filename
 * @param {string} mimetype - File MIME type
 * @param {string} folder - Folder path in R2 bucket (e.g., 'properties')
 * @returns {Promise<string>} - Public URL of uploaded file
 */
const uploadToR2 = async (fileBuffer, originalName, mimetype, folder = 'properties') => {
  try {
    // Generate unique filename
    const timestamp = Date.now();
    const randomString = crypto.randomBytes(8).toString('hex');
    const ext = path.extname(originalName);
    const filename = `${folder}/${timestamp}-${randomString}${ext}`;

    // Upload to R2
    const upload = new Upload({
      client: r2Client,
      params: {
        Bucket: bucketName,
        Key: filename,
        Body: fileBuffer,
        ContentType: mimetype,
        // Make the object publicly readable
        // Note: This requires your R2 bucket to allow public access
      },
    });

    await upload.done();

    // Return public URL
    const fileUrl = `${publicUrl}/${filename}`;
    return fileUrl;
  } catch (error) {
    console.error('R2 Upload Error:', error);
    throw new Error('Failed to upload file to Cloudflare R2');
  }
};

/**
 * Upload multiple files to Cloudflare R2
 * @param {Array} files - Array of file objects with buffer, originalname, and mimetype
 * @param {string} folder - Folder path in R2 bucket
 * @returns {Promise<Array<string>>} - Array of public URLs
 */
const uploadMultipleToR2 = async (files, folder = 'properties') => {
  try {
    const uploadPromises = files.map(file => 
      uploadToR2(file.buffer, file.originalname, file.mimetype, folder)
    );
    
    const urls = await Promise.all(uploadPromises);
    return urls;
  } catch (error) {
    console.error('R2 Multiple Upload Error:', error);
    throw new Error('Failed to upload files to Cloudflare R2');
  }
};

/**
 * Delete a file from Cloudflare R2
 * @param {string} fileUrl - Full URL of the file
 * @returns {Promise<boolean>} - Success status
 */
const deleteFromR2 = async (fileUrl) => {
  try {
    // Extract filename from URL
    const filename = fileUrl.replace(`${publicUrl}/`, '');

    const command = new DeleteObjectCommand({
      Bucket: bucketName,
      Key: filename,
    });

    await r2Client.send(command);
    return true;
  } catch (error) {
    console.error('R2 Delete Error:', error);
    throw new Error('Failed to delete file from Cloudflare R2');
  }
};

/**
 * Delete multiple files from Cloudflare R2
 * @param {Array<string>} fileUrls - Array of file URLs
 * @returns {Promise<boolean>} - Success status
 */
const deleteMultipleFromR2 = async (fileUrls) => {
  try {
    const deletePromises = fileUrls.map(url => deleteFromR2(url));
    await Promise.all(deletePromises);
    return true;
  } catch (error) {
    console.error('R2 Multiple Delete Error:', error);
    throw new Error('Failed to delete files from Cloudflare R2');
  }
};

module.exports = {
  uploadToR2,
  uploadMultipleToR2,
  deleteFromR2,
  deleteMultipleFromR2,
};

