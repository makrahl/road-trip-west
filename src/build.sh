#!/bin/bash
# Builds ../index.html from the source files (single-file app)
cd "$(dirname "$0")"
awk '
  $0=="/*@CSS*/" { while ((getline l < "app.css") > 0) print l; while ((getline l < "theme.css") > 0) print l; next }
  $0=="//@JS"   { n=split("engine.js art.js data.js stations1.js stations2.js pages.js", f, " ");
                  for (i=1;i<=n;i++) { while ((getline l < f[i]) > 0) print l; close(f[i]) } next }
  { print }' shell.html > ../index.html
echo "built ../index.html ($(wc -c < ../index.html) bytes)"
