$Origem = "backups-dados"
$Destino = "C:\Users\Portifolio\backups"

New-Item -ItemType Directory -Force -Path $Destino | Out-Null

docker compose exec -T backup sh -c "ls -1 /backups/portifolio_*.dump" |
ForEach-Object {
    $Arquivo = Split-Path $_ -Leaf

    docker compose cp "backup:/backups/$Arquivo" "$Destino\$Arquivo"
}

Write-Host "Cópia dos backups concluída."