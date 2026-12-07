<#
.SYNOPSIS
  Lightweight zero-dependency local HTTP server for Aftertaste Coffee Bar.
  Run: powershell -ExecutionPolicy Bypass -File .\serve.ps1
#>
param(
  [int]$Port = 4173
)

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$prefix = "http://localhost:$Port/"

$mimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".webp" = "image/webp"
  ".svg"  = "image/svg+xml"
  ".mp4"  = "video/mp4"
  ".ico"  = "image/x-icon"
  ".txt"  = "text/plain; charset=utf-8"
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)
$listener.Start()
Write-Host "Aftertaste Coffee Bar running at $prefix (Press Ctrl+C to stop)"

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    try {
      $reqPath = $ctx.Request.Url.AbsolutePath.TrimStart("/")
      if ([string]::IsNullOrWhiteSpace($reqPath)) { $reqPath = "index.html" }
      $safeRel = $reqPath.Replace("/", "\")
      $fullPath = [System.IO.Path]::GetFullPath((Join-Path $root $safeRel))

      if (-not $fullPath.StartsWith($root) -or -not (Test-Path $fullPath -PathType Leaf)) {
        $ctx.Response.StatusCode = 404
        $bytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
        $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
        $ctx.Response.Close()
        continue
      }

      $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
      $ctx.Response.ContentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
      $ctx.Response.AddHeader("Accept-Ranges", "bytes")

      $fileInfo = Get-Item $fullPath
      $totalLen = $fileInfo.Length
      $rangeHeader = $ctx.Request.Headers["Range"]

      if ($rangeHeader -and $rangeHeader -match "bytes=(\d+)-(\d*)") {
        $start = [int64]$Matches[1]
        $end = if ($Matches[2]) { [int64]$Matches[2] } else { $totalLen - 1 }
        if ($end -ge $totalLen) { $end = $totalLen - 1 }
        $chunkLen = $end - $start + 1

        $ctx.Response.StatusCode = 206
        $ctx.Response.AddHeader("Content-Range", "bytes $start-$end/$totalLen")
        $ctx.Response.ContentLength64 = $chunkLen

        if ($ctx.Request.HttpMethod -ne "HEAD") {
          $fs = [System.IO.File]::OpenRead($fullPath)
          try {
            $fs.Seek($start, [System.IO.SeekOrigin]::Begin) | Out-Null
            $buffer = New-Object byte[] $chunkLen
            [void]$fs.Read($buffer, 0, [int]$chunkLen)
            $ctx.Response.OutputStream.Write($buffer, 0, [int]$chunkLen)
          } finally {
            $fs.Dispose()
          }
        }
      } else {
        $ctx.Response.ContentLength64 = $totalLen
        if ($ctx.Request.HttpMethod -ne "HEAD") {
          $bytes = [System.IO.File]::ReadAllBytes($fullPath)
          $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
        }
      }
      $ctx.Response.Close()
    } catch [System.Net.HttpListenerException] {
      # Browser aborted range/media connection mid-stream (normal for video buffering)
      try { $ctx.Response.Abort() } catch {}
    } catch {
      try { $ctx.Response.Abort() } catch {}
    }
  }
} finally {
  $listener.Stop()
}
