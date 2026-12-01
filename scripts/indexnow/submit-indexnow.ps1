param(
  [string]$Key = $env:INDEXNOW_KEY,
  [switch]$DryRun,
  [switch]$FromSitemap,
  [string[]]$Urls = @()
)

$nodeArgs = @("scripts/indexnow/submit-indexnow.mjs")
if ($DryRun) { $nodeArgs += "--dry-run" }
if ($FromSitemap) { $nodeArgs += "--from-sitemap" }
if ($Key) { $nodeArgs += @("--key", $Key) }
if ($Urls.Count -gt 0) {
  $nodeArgs += "--urls"
  $nodeArgs += $Urls
}

node @nodeArgs
