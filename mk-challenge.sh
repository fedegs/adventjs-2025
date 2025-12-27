#!/bin/bash

if [ -z "$1" ]; then
    echo "Uso: $0 <número_del_challenge>"
    exit 1
fi

NUM="$1"
FOLDER="challenge-$NUM"

files=("README.md" "solution.ts" "test.spec.ts")

if [ -d "$FOLDER" ]; then
    echo "La carpeta '$FOLDER' ya existe."
else
    mkdir "$FOLDER"
    echo "Carpeta '$FOLDER' creada."
fi

for file in "${files[@]}"; do
    FILE_PATH="$FOLDER/$file"

    if [ "$file" == "README.md" ]; then
        cat <<EOF > "$FILE_PATH"
# Challenge $NUM

Dificultad:



## Ejemplos

\`\`\`javascript

\`\`\`
EOF
        echo "Template de README.md creado en '$FILE_PATH'."
    else
        touch "$FILE_PATH"
        echo "Archivo '$file' creado en '$FOLDER'."
    fi
done
