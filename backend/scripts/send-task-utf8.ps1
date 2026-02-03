# send-task-utf8.ps1
# PowerShell helper to POST JSON encoded in UTF-8 to the API
param(
  [string]$Url = 'http://localhost:3000/api/tasks',
  [string]$Title = 'ธราเทพ จันทร์ดำ',
  [string]$Description = '6604101335'
)

$body = @{ title = $Title; description = $Description } | ConvertTo-Json -Depth 3
$bytes = [System.Text.Encoding]::UTF8.GetBytes($body)

$wc = New-Object System.Net.WebClient
$wc.Headers.Add('Content-Type','application/json; charset=utf-8')

$responseBytes = $wc.UploadData($Url, $bytes)
$response = [System.Text.Encoding]::UTF8.GetString($responseBytes)
Write-Output "Response:`n$response"