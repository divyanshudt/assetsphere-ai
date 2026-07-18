#!/usr/bin/env bash

# AssetSphere AI - Database Backup Utility
# Ensure the script exits immediately if a command fails, or if an undefined variable is referenced.
set -euo pipefail

# Configuration
BACKUP_DIR="${BACKUP_DIR:-./backups}"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
DB_NAME="${DB_NAME:-assetsphere}"
MONGO_URI="${MONGODB_URI:-mongodb://localhost:27017/${DB_NAME}}"
BACKUP_NAME="${DB_NAME}_backup_${TIMESTAMP}"
OUTPUT_PATH="${BACKUP_DIR}/${BACKUP_NAME}.tar.gz"

echo "=== AssetSphere AI Database Backup ==="
echo "Time: $(date)"
echo "DB: ${DB_NAME}"

# Ensure backup directory exists
mkdir -p "${BACKUP_DIR}"

# Check if mongodump utility is installed
if ! command -v mongodump &> /dev/null; then
    echo "ERROR: 'mongodump' utility is not installed or not in PATH."
    echo "Please install MongoDB Database Tools: https://www.mongodb.com/try/download/database-tools"
    exit 1
fi

echo "Creating compressed database backup..."
if mongodump --uri="${MONGO_URI}" --archive="${OUTPUT_PATH}" --gzip; then
    echo "Backup completed successfully!"
    echo "Backup File: ${OUTPUT_PATH}"
    echo "File Size: $(du -h "${OUTPUT_PATH}" | cut -f1)"
else
    echo "ERROR: Backup creation failed!"
    exit 1
fi
