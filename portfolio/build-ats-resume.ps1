# Generates the ATS-friendly resume (DOCX + PDF) from ats-resume.json.
# Requirements: Windows PowerShell 5.1+, Google Chrome (for the PDF).
# Usage: powershell -ExecutionPolicy Bypass -File .\build-ats-resume.ps1
# The DOCX is a real OOXML document (no Word automation, no tables, no text boxes).

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$jsonPath = Join-Path $scriptDir 'ats-resume.json'
$docxPath = Join-Path $scriptDir 'Ahmed_Salah_Roshdy_ATS_Resume.docx'
$pdfPath = Join-Path $scriptDir 'Ahmed_Salah_Roshdy_ATS_Resume.pdf'
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
if (!(Test-Path $chrome)) { $chrome = 'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe' }
if (!(Test-Path $chrome)) { throw 'Google Chrome was not found.' }

$d = [IO.File]::ReadAllText($jsonPath, [Text.Encoding]::UTF8) | ConvertFrom-Json
$emdash = [string][char]0x2014
$bullet = [string][char]0x2022

function XmlEscape([string]$s) {
  if ($null -eq $s) { return '' }
  $s = $s -replace '&', '&amp;'
  $s = $s -replace '<', '&lt;'
  $s = $s -replace '>', '&gt;'
  $s = $s -replace '"', '&quot;'
  return $s
}

function HtmlEscape([string]$s) {
  if ($null -eq $s) { return '' }
  $s = $s -replace '&', '&amp;'
  $s = $s -replace '<', '&lt;'
  $s = $s -replace '>', '&gt;'
  $s = $s -replace '"', '&quot;'
  return $s
}

function New-Run {
  param([string]$Text, [bool]$Bold = $false)
  $rpr = ''
  if ($Bold) { $rpr = '<w:b/>' }
  return '<w:r><w:rPr>' + $rpr + '</w:rPr><w:t xml:space="preserve">' + (XmlEscape $Text) + '</w:t></w:r>'
}

function New-Para {
  param([string]$Style, [string]$Runs)
  return '<w:p><w:pPr><w:pStyle w:val="' + $Style + '"/></w:pPr>' + $Runs + '</w:p>'
}

function New-Bullet {
  param([string]$Text)
  return '<w:p><w:pPr><w:pStyle w:val="Bullet"/><w:numPr><w:ilvl w:val="0"/><w:numId w:val="1"/></w:numPr></w:pPr>' + (New-Run $Text) + '</w:p>'
}

# ---------------------------------------------------------------------------
# DOCX package
# ---------------------------------------------------------------------------

$body = ''
$body += New-Para 'Name' (New-Run $d.name)
$body += New-Para 'Role' (New-Run $d.title)
$body += New-Para 'Contact' (New-Run ($d.location + ' | ' + $d.email + ' | ' + $d.phone))
$body += New-Para 'Contact' (New-Run ('LinkedIn: ' + $d.linkedin))
$body += New-Para 'Contact' (New-Run ('Portfolio: ' + $d.portfolio))

$body += New-Para 'Heading1' (New-Run 'Professional Summary')
$body += New-Para 'Normal' (New-Run $d.summary)

$body += New-Para 'Heading1' (New-Run 'Key Achievements')
foreach ($ach in @($d.keyAchievements)) { $body += New-Bullet $ach }

$body += New-Para 'Heading1' (New-Run 'Work Experience')
foreach ($job in @($d.experience)) {
  $body += New-Para 'Normal' ((New-Run $job.company $true) + (New-Run ($emdash + ' ' + $job.jobTitle)))
  $body += New-Para 'Meta' (New-Run $job.dates)
  foreach ($b in @($job.bullets)) { $body += New-Bullet $b }
}

$body += New-Para 'Heading2' (New-Run $d.earlierRoles.heading)
foreach ($role in @($d.earlierRoles.items)) {
  $body += New-Para 'Normal' (New-Run $role)
}

$body += New-Para 'Heading1' (New-Run 'Technical Skills')
foreach ($group in @($d.technicalSkills)) {
  $body += New-Para 'Normal' ((New-Run ($group.label + ':') $true) + (New-Run (' ' + $group.items)))
}

$body += New-Para 'Heading1' (New-Run 'Software Skills')
$body += New-Para 'Normal' (New-Run $d.softwareSkills)

$body += New-Para 'Heading1' (New-Run 'Key Projects & Clients')
$body += New-Para 'Normal' ((New-Run 'Selected clients and initiatives: ') + (New-Run $d.clients))
$body += New-Para 'Normal' (New-Run $d.clientsNote)

$body += New-Para 'Heading1' (New-Run 'Education & Certifications')
foreach ($edu in @($d.education)) {
  $body += New-Para 'Normal' ((New-Run $edu.institution $true) + (New-Run ($emdash + ' ' + $edu.detail + ' | ' + $edu.grade)))
}
foreach ($cert in @($d.certifications)) {
  $body += New-Para 'Normal' ((New-Run $cert.institution $true) + (New-Run ($emdash + ' ' + $cert.detail + ' | ' + $cert.grade)))
}

$body += New-Para 'Heading1' (New-Run 'Languages')
$body += New-Para 'Normal' (New-Run $d.languages)

$documentXml = @'
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>
'@ + $body + @'
<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="720" w:right="900" w:bottom="720" w:left="900" w:header="360" w:footer="360" w:gutter="0"/><w:cols w:space="720"/><w:docGrid w:linePitch="360"/></w:sectPr>
</w:body></w:document>
'@

$stylesXml = @'
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:eastAsia="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:sz w:val="21"/><w:szCs w:val="21"/><w:lang w:val="en-US" w:eastAsia="en-US" w:bidi="ar-SA"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="60" w:line="252" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:after="60" w:line="252" w:lineRule="auto"/></w:pPr><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Name"><w:name w:val="Name"/><w:basedOn w:val="Normal"/><w:next w:val="Role"/><w:qFormat/><w:pPr><w:spacing w:after="20" w:line="240" w:lineRule="auto"/></w:pPr><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:b/><w:sz w:val="40"/><w:szCs w:val="40"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Role"><w:name w:val="Role"/><w:basedOn w:val="Normal"/><w:next w:val="Contact"/><w:pPr><w:spacing w:after="40"/></w:pPr><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:b/><w:sz w:val="23"/><w:szCs w:val="23"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Contact"><w:name w:val="Contact"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="10" w:line="240" w:lineRule="auto"/></w:pPr><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:color w:val="333333"/><w:sz w:val="19"/><w:szCs w:val="19"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Meta"><w:name w:val="Meta"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="30"/></w:pPr><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:color w:val="444444"/><w:sz w:val="19"/><w:szCs w:val="19"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:keepLines/><w:spacing w:before="220" w:after="60"/><w:pBdr><w:bottom w:val="single" w:sz="6" w:space="1" w:color="808080"/></w:pBdr><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:b/><w:caps/><w:color w:val="111111"/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:keepLines/><w:spacing w:before="140" w:after="20"/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:b/><w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Bullet"><w:name w:val="Bullet"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:after="20"/><w:ind w:left="360" w:hanging="180"/></w:pPr><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr></w:style>
</w:styles>
'@

$numberingXml = @'
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:numbering xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
<w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="singleLevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="BULLET_CHAR"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="360" w:hanging="180"/></w:pPr><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/></w:rPr></w:lvl></w:abstractNum>
<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num>
</w:numbering>
'@
$numberingXml = $numberingXml.Replace('BULLET_CHAR', $bullet)

$contentTypesXml = @'
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
<Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/>
<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
<Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
</Types>
'@

$rootRelsXml = @'
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>
'@

$documentRelsXml = @'
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/>
</Relationships>
'@

$coreXml = @'
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
<dc:title>Ahmed Salah Roshdy - ATS Resume</dc:title>
<dc:subject>Graphic Designer | Motion Graphics Designer</dc:subject>
<dc:creator>Ahmed Salah Roshdy</dc:creator>
<cp:keywords>Graphic Design, Motion Graphics, Brand Identity, Visual Communication, Digital Advertising, Print Design</cp:keywords>
<dc:description>ATS-friendly resume generated from ats-resume.json.</dc:description>
<cp:lastModifiedBy>Ahmed Salah Roshdy</cp:lastModifiedBy>
<dcterms:created xsi:type="dcterms:W3CDTF">2026-12-13T00:00:00Z</dcterms:created>
<dcterms:modified xsi:type="dcterms:W3CDTF">2026-12-13T00:00:00Z</dcterms:modified>
</cp:coreProperties>
'@

$appXml = @'
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">
<Application>Microsoft Office Word</Application>
<DocSecurity>0</DocSecurity>
<ScaleCrop>false</ScaleCrop>
<Company></Company>
<LinksUpToDate>false</LinksUpToDate>
<SharedDoc>false</SharedDoc>
<HyperlinksChanged>false</HyperlinksChanged>
<AppVersion>16.0000</AppVersion>
</Properties>
'@

$tempRoot = Join-Path $env:TEMP ('ats-docx-' + [Guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $tempRoot | Out-Null
New-Item -ItemType Directory -Path (Join-Path $tempRoot '_rels') | Out-Null
New-Item -ItemType Directory -Path (Join-Path $tempRoot 'word') | Out-Null
New-Item -ItemType Directory -Path (Join-Path $tempRoot 'word\_rels') | Out-Null
New-Item -ItemType Directory -Path (Join-Path $tempRoot 'docProps') | Out-Null

$utf8 = [Text.UTF8Encoding]::new($false)
[IO.File]::WriteAllText((Join-Path $tempRoot '[Content_Types].xml'), $contentTypesXml, $utf8)
[IO.File]::WriteAllText((Join-Path $tempRoot '_rels\.rels'), $rootRelsXml, $utf8)
[IO.File]::WriteAllText((Join-Path $tempRoot 'word\document.xml'), $documentXml, $utf8)
[IO.File]::WriteAllText((Join-Path $tempRoot 'word\styles.xml'), $stylesXml, $utf8)
[IO.File]::WriteAllText((Join-Path $tempRoot 'word\numbering.xml'), $numberingXml, $utf8)
[IO.File]::WriteAllText((Join-Path $tempRoot 'word\_rels\document.xml.rels'), $documentRelsXml, $utf8)
[IO.File]::WriteAllText((Join-Path $tempRoot 'docProps\core.xml'), $coreXml, $utf8)
[IO.File]::WriteAllText((Join-Path $tempRoot 'docProps\app.xml'), $appXml, $utf8)

if (Test-Path $docxPath) { Remove-Item $docxPath -Force }
[IO.Compression.ZipFile]::CreateFromDirectory($tempRoot, $docxPath, [IO.Compression.CompressionLevel]::Optimal, $false)
Remove-Item $tempRoot -Recurse -Force

# ---------------------------------------------------------------------------
# Printable HTML -> PDF (Chrome headless)
# ---------------------------------------------------------------------------

function H2([string]$text) { return '<h2>' + (HtmlEscape $text) + '</h2>' }
function P([string]$text) { return '<p>' + (HtmlEscape $text) + '</p>' }
function Bullets([object[]]$items) {
  $out = '<ul>'
  foreach ($item in @($items)) { $out += '<li>' + (HtmlEscape ([string]$item)) + '</li>' }
  return $out + '</ul>'
}

$html = ''
$html += '<!doctype html><html lang="en"><head><meta charset="utf-8">'
$html += '<meta name="author" content="Ahmed Salah Roshdy">'
$html += '<meta name="robots" content="noindex,nofollow">'
$html += '<title>Ahmed Salah Roshdy - ATS Resume</title>'
$html += @'
<style>
@page{size:A4;margin:10mm 12mm}
html,body{margin:0;padding:0;background:#fff;color:#111}
body{font-family:Arial,Helvetica,sans-serif;font-size:10pt;line-height:1.26}
h1{font-size:19pt;line-height:1.1;margin:0 0 2pt;letter-spacing:.2pt}
.role{font-size:11pt;font-weight:700;margin:0 0 2pt}
.contact{font-size:9pt;line-height:1.45;margin:0 0 1pt;color:#222}
h2{font-size:10.5pt;text-transform:uppercase;letter-spacing:.5pt;margin:7pt 0 3pt;padding-bottom:1.5pt;border-bottom:1px solid #888;break-after:avoid}
h3{font-size:10pt;margin:5pt 0 1pt;break-after:avoid}
p{margin:0 0 2pt}
ul{margin:0 0 2pt 14pt;padding:0}
li{margin:0 0 1pt;padding-left:1pt}
.meta{font-size:9pt;color:#444;margin:0 0 2pt}
a{color:inherit;text-decoration:none}
strong{font-weight:700}
</style></head><body>
'@

$html += '<h1>' + (HtmlEscape $d.name) + '</h1>'
$html += '<p class="role">' + (HtmlEscape $d.title) + '</p>'
$html += '<p class="contact">' + (HtmlEscape $d.location) + ' | <a href="mailto:' + (HtmlEscape $d.email) + '">' + (HtmlEscape $d.email) + '</a> | <a href="tel:+966570862541">' + (HtmlEscape $d.phone) + '</a></p>'
$html += '<p class="contact"><a href="' + (HtmlEscape $d.linkedin) + '">LinkedIn: ' + (HtmlEscape $d.linkedin) + '</a></p>'
$html += '<p class="contact"><a href="' + (HtmlEscape $d.portfolio) + '">Portfolio: ' + (HtmlEscape $d.portfolio) + '</a></p>'

$html += H2 'Professional Summary'
$html += P $d.summary

$html += H2 'Key Achievements'
$html += Bullets $d.keyAchievements

$html += H2 'Work Experience'
foreach ($job in @($d.experience)) {
  $html += '<h3>' + (HtmlEscape $job.company) + ' ' + $emdash + ' ' + (HtmlEscape $job.jobTitle) + '</h3>'
  $html += '<p class="meta">' + (HtmlEscape $job.dates) + '</p>'
  $html += Bullets $job.bullets
}

$html += '<h3>' + (HtmlEscape $d.earlierRoles.heading) + '</h3>'
$html += Bullets $d.earlierRoles.items

$html += H2 'Technical Skills'
foreach ($group in @($d.technicalSkills)) {
  $html += '<p><strong>' + (HtmlEscape $group.label) + ':</strong> ' + (HtmlEscape $group.items) + '</p>'
}

$html += H2 'Software Skills'
$html += P $d.softwareSkills

$html += H2 'Key Projects & Clients'
$html += '<p><strong>Selected clients and initiatives:</strong> ' + (HtmlEscape $d.clients) + '</p>'
$html += P $d.clientsNote

$html += H2 'Education & Certifications'
foreach ($edu in @($d.education)) {
  $html += '<p><strong>' + (HtmlEscape $edu.institution) + '</strong> ' + $emdash + ' ' + (HtmlEscape $edu.detail) + ' | ' + (HtmlEscape $edu.grade) + '</p>'
}
foreach ($cert in @($d.certifications)) {
  $html += '<p><strong>' + (HtmlEscape $cert.institution) + '</strong> ' + $emdash + ' ' + (HtmlEscape $cert.detail) + ' | ' + (HtmlEscape $cert.grade) + '</p>'
}

$html += H2 'Languages'
$html += P $d.languages
$html += '</body></html>'

$htmlPath = Join-Path $env:TEMP ('ats-resume-' + [Guid]::NewGuid().ToString('N') + '.html')
[IO.File]::WriteAllText($htmlPath, $html, $utf8)

if (Test-Path $pdfPath) { Remove-Item $pdfPath -Force }
$uri = ([Uri]$htmlPath).AbsoluteUri
$chromeArgs = @(
  '--headless=new',
  '--disable-gpu',
  '--no-pdf-header-footer',
  '--run-all-compositor-stages-before-draw',
  '--virtual-time-budget=3000',
  ('--print-to-pdf="' + $pdfPath + '"'),
  ('"' + $uri + '"')
)
$proc = Start-Process -FilePath $chrome -ArgumentList ($chromeArgs -join ' ') -Wait -PassThru -NoNewWindow
if (!(Test-Path $pdfPath)) {
  throw ('Chrome PDF generation failed with exit code ' + $proc.ExitCode)
}

Remove-Item $htmlPath -Force -ErrorAction SilentlyContinue

Write-Output ('DOCX: ' + $docxPath + ' (' + (Get-Item $docxPath).Length + ' bytes)')
Write-Output ('PDF:  ' + $pdfPath + ' (' + (Get-Item $pdfPath).Length + ' bytes)')
