# Defines a mandatory parameter 'Name' for the script.
param (
    [Parameter(Mandatory=$true)]
    [string]$Name
)

# Get the current date and format it for Flyway (YYYY.MM.DD.HH.MM.SS)
$timestamp = Get-Date -Format "yyyy.MM.dd.HH.mm.ss"

# Construct the filename
$filename = "V${timestamp}__${Name}.sql"

# Create the new empty file
New-Item -ItemType File -Path $filename

# Print the name of the file that was created
Write-Output "Created migration file: $filename"