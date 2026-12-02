param([switch]$Create)

$ErrorActionPreference = 'Stop'
$email = Read-Host $(if ($Create) { 'New admin email' } else { 'Existing admin email' })
$nodeArguments = @('scripts/set-admin-password.js')
if ($Create) { $nodeArguments += '--create' }
$secret = Read-Host 'New admin password' -AsSecureString
$confirmation = Read-Host 'Confirm new admin password' -AsSecureString
try {
    $password = [Net.NetworkCredential]::new('', $secret).Password
    $confirmed = [Net.NetworkCredential]::new('', $confirmation).Password
    if ($password -cne $confirmed) { throw 'The passwords do not match.' }

    Push-Location (Split-Path -Parent $PSScriptRoot)
    try {
        $OutputEncoding = [Text.UTF8Encoding]::new($false)
        @{ email = $email; password = $password } | ConvertTo-Json -Compress | node @nodeArguments
        if ($LASTEXITCODE) { throw 'The admin account could not be saved.' }
    } finally {
        Pop-Location
    }
} finally {
    Remove-Variable password, confirmed -ErrorAction SilentlyContinue
    $secret.Dispose()
    $confirmation.Dispose()
}
