[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
[xml]$xml = Get-Content 'c:\Users\lleraheemall\Desktop\practical-4\temp_docx\word\document.xml' -Encoding UTF8
$ns = New-Object System.Xml.XmlNamespaceManager($xml.NameTable)
$ns.AddNamespace('w', 'http://schemas.openxmlformats.org/wordprocessingml/2006/main')

$tNodes = $xml.SelectNodes('//w:t', $ns)
Write-Output "Total w:t nodes: $($tNodes.Count)"
foreach ($t in $tNodes) {
    Write-Output $t.InnerText
}
