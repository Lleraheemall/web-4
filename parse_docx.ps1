[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
[xml]$xml = Get-Content 'c:\Users\lleraheemall\Desktop\practical-4\temp_docx\word\document.xml' -Encoding UTF8
$ns = New-Object System.Xml.XmlNamespaceManager($xml.NameTable)
$ns.AddNamespace('w', 'http://schemas.openxmlformats.org/wordprocessingml/2006/main')

$paragraphs = $xml.SelectNodes('//w:p', $ns)
foreach ($p in $paragraphs) {
    $textRuns = $p.SelectNodes('.//w:t', $ns)
    $pText = ""
    foreach ($t in $textRuns) {
        $pText += $t.InnerText
    }
    if ($pText) {
        Write-Output $pText
    }
}
