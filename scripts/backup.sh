#!/bin/sh

set -e

DATA=$(date +%Y-%m-%d_%H-%M-%S)
ARQUIVO="/backups/portifolio_$DATA.dump"

pg_dump \
  -h banco \
  -U "$POSTGRES_USER" \
  -d "$POSTGRES_DB" \
  -Fc \
  -f "$ARQUIVO"

echo "Backup criado: $ARQUIVO"

# Remove backups com mais de 7 dias
find /backups -name "portifolio_*.dump" -type f -mtime +7 -delete