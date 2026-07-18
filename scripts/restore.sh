#!/usr/bin/env bash

# AssetSphere AI - Database Restore Utility
set -euo pipefail

# Configuration
DB_NAME="${DB_NAME:-assetsphere}"
MONGO_URI="${MONGODB_URI:-mongodb://localhost:27017/${DB_NAME}}"
BACKUP_FILE="${1:-}"

echo "=== AssetSphere AI Database Restore ==="

# Check parameter
if [ -z "${BACKUP_FILE}" ]; then
    echo "ERROR: Backup file path not provided."
    echo "Usage: ./scripts/restore.sh <path-to-backup-archive.tar.gz>"
    exit 1
fi

# Check file existence
if [ ! -f "${BACKUP_FILE}" ]; then
    echo "ERROR: Backup file does not exist: ${BACKUP_FILE}"
    exit 1
fi

# Check if mongorestore utility is installed
if ! command -v mongorestore &> /dev/null; then
    echo "ERROR: 'mongorestore' utility is not installed or not in PATH."
    echo "Please install MongoDB Database Tools: https://www.mongodb.com/try/download/database-tools"
    exit 1
fi

echo "Restoring database from: ${BACKUP_FILE}..."
if mongorestore --uri="${MONGO_URI}" --archive="${BACKUP_FILE}" --gzip --drop; then
    echo "Restore completed successfully!"
else
    echo "ERROR: Restore failed!"
    exit 1
fi
