$video = "hospital_showcase.cy.js.mp4"
$audio = "tanitim.mp3"
$output = "Final_Sunum.mp4"
$ffmpeg = ".\ffmpeg.exe"
$ffprobe = ".\ffprobe.exe"

if (-not (Test-Path $video)) { Write-Error "Video not found"; exit 1 }
if (-not (Test-Path $audio)) { Write-Error "Audio not found"; exit 1 }

# Get durations
$videoDur = & $ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 $video
$audioDur = & $ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 $audio

$videoDur = [double]$videoDur
$audioDur = [double]$audioDur

Write-Host "Video Duration: $videoDur"
Write-Host "Audio Duration: $audioDur"

if ($audioDur -gt $videoDur) {
    $diff = $audioDur - $videoDur
    Write-Host "Audio is longer. Extending video by $diff seconds..."
    # Use tpad to clone last frame
    # Note: tpad requires re-encoding
    & $ffmpeg -y -i $video -i $audio -filter_complex "[0:v]tpad=stop_mode=clone:stop_duration=$diff[v]" -map "[v]" -map 1:a -c:v libx264 -c:a aac -shortest $output
} else {
    Write-Host "Video is longer (or equal). Trimming video..."
    & $ffmpeg -y -i $video -i $audio -map 0:v -map 1:a -c:v copy -c:a aac -shortest $output
}

if ($LASTEXITCODE -eq 0) {
    Write-Host "Success! Output saved to $output"
} else {
    Write-Error "FFmpeg failed."
}
