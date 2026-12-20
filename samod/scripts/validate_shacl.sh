#!/bin/bash

GREEN='\033[0;32m'
RED='\033[0;31m'
BOLD='\033[1m'
NC='\033[0m'

for i in {6..6}; do
    echo -e "\n${BOLD}=== Iteration $i ==="
    shacl_file="../iterations/iter0$i/shapes/s0$i.ttl"
    tbox_file="../iterations/iter0$i/tbox/tbox0$i.ttl"
    abox_dir="../iterations/iter0$i/abox/"
    for abox_file in ${abox_dir}/*; do
        filename=$(basename "$abox_file")
        output=$(pyshacl -s "$shacl_file" -e "$tbox_file" -m -i rdfs -a -j -f human "$abox_file")
        exit_code=$?

        if [ "$exit_code" -eq 0 ]; then
            echo -e "${GREEN}✔ Validation Report Conforms: True${NC} | $filename"
        else
            echo -e "${RED}✘ Validation Report Conforms: False${NC} | $filename"
            echo "$output"
        fi
    done
done