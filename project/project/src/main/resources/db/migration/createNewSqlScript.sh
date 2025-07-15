#!/bin/bash
timestamp=$(date "+%Y.%m.%d.%H.%M.%S")
name=$1
filename="V"$timestamp"__"$name".sql"

touch $filename
echo $filename