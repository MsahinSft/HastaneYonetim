$url = "https://www.gyan.dev/ffmpeg/builds/ffmpeg-release-essentials.zip"
$output = "ffmpeg.zip"
$extractPath = "ffmpeg_temp"

Write-Host "Downloading FFmpeg..."
Invoke-WebRequest -Uri $url -OutFile $output

Write-Host "Extracting..."
Expand-Archive -Path $output -DestinationPath $extractPath -Force

Write-Host "Locating binaries..."
$binPath = Get-ChildItem -Path $extractPath -Recurse -Filter "ffmpeg.exe" | Select-Object -ExpandProperty DirectoryName

Write-Host "Moving binaries to current directory..."
Move-Item -Path "$binPath\ffmpeg.exe" -Destination . -Force
Move-Item -Path "$binPath\ffprobe.exe" -Destination . -Force

Write-Host "Cleaning up..."
Remove-Item -Path $output -Force
Remove-Item -Path $extractPath -Recurse -Force

Write-Host "FFmpeg setup complete."
