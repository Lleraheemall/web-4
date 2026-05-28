try {
    [void][System.Reflection.Assembly]::LoadWithPartialName("System.Runtime.WindowsRuntime")
    $pdfType = [Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType=WindowsRuntime]
    Write-Output "Successfully loaded Windows.Data.Pdf class!"
} catch {
    Write-Error $_
}
