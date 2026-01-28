$grayBase64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/v37fwAJ/wP4+8s3IgAAAABJRU5ErkJggg==" # 更浅的灰 #90A4AE
$greenBase64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN88eLffwAJ0gPh/8s3IgAAAABJRU5ErkJggg==" # Teal #00897B

function Save-Base64Image {
    param (
        [string]$base64,
        [string]$path
    )
    $bytes = [System.Convert]::FromBase64String($base64)
    [System.IO.File]::WriteAllBytes($path, $bytes)
}

$files = @(
    @{name="home.png"; type="gray"},
    @{name="home-active.png"; type="green"},
    @{name="map.png"; type="gray"},
    @{name="map-active.png"; type="green"},
    @{name="shop.png"; type="gray"},
    @{name="shop-active.png"; type="green"},
    @{name="community.png"; type="gray"},
    @{name="community-active.png"; type="green"}
)

foreach ($file in $files) {
    $targetPath = Join-Path "images/tabbar" $file.name
    if ($file.type -eq "gray") {
        Save-Base64Image -base64 $grayBase64 -path $targetPath
    } else {
        Save-Base64Image -base64 $greenBase64 -path $targetPath
    }
    Write-Host "Created $targetPath"
}
