# move-to-twa.ps1
# This script moves all relevant files to android-twa/ and overwrites existing ones.

# Set destination directory
$dest = "android-twa"

# Ensure the destination directory exists
if (!(Test-Path -Path $dest)) {
    New-Item -ItemType Directory -Path $dest
}

Write-Output "Moving app build files..."
# Move contents of app/ to android-twa (force overwrite)
Move-Item -Path "app\*" -Destination $dest -Force -ErrorAction SilentlyContinue

Write-Output "Moving project files (keystore, manifest, gradle, APKs)..."
# Move other key project files to android-twa
$filesToMove = @(
    "android.keystore",
    "twa-manifest.json",
    "build.gradle",
    "settings.gradle"
)

# Move specific files
foreach ($file in $filesToMove) {
    if (Test-Path $file) {
        Move-Item -Path $file -Destination $dest -Force -ErrorAction SilentlyContinue
    }
}

# Move matching files (gradle wrapper, APKs etc.)
Move-Item -Path "gradle*" -Destination $dest -Force -ErrorAction SilentlyContinue
Move-Item -Path "app-release*" -Destination $dest -Force -ErrorAction SilentlyContinue

Write-Output "✅ Files successfully moved to android-twa/"
