param(
    [string]$Path
)

[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
Add-Type -AssemblyName System.IO.Compression.FileSystem

if (-not (Test-Path $Path)) {
    Write-Error "File not found: $Path"
    exit 1
}

$zip = [System.IO.Compression.ZipFile]::OpenRead($Path)
$entry = $zip.Entries | Where-Object { $_.FullName -eq 'word/document.xml' }
if (-not $entry) {
    Write-Error "Not a valid docx file or word/document.xml not found."
    $zip.Dispose()
    exit 1
}

$stream = $entry.Open()
$reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::UTF8)
$xmlText = $reader.ReadToEnd()
$reader.Close()
$stream.Close()
$zip.Dispose()

$xml = [xml]$xmlText
$ns = New-Object Xml.XmlNamespaceManager($xml.NameTable)
$ns.AddNamespace("w", "http://schemas.openxmlformats.org/wordprocessingml/2006/main")

$paragraphs = $xml.SelectNodes("//w:p", $ns)
foreach ($p in $paragraphs) {
    $pText = ""
    $ts = $p.SelectNodes(".//w:t", $ns)
    foreach ($t in $ts) {
        $pText += $t.InnerText
    }
    if ($pText.Trim() -ne "") {
        # Using [Console]::WriteLine to bypass Powershell's pipeline encoding issues
        [Console]::WriteLine($pText)
    }
}
