#!/usr/bin/env bash
set -euo pipefail

usage() {
	echo "Usage: make rename name=<new-module-name>"
	echo "   or: $0 <new-module-name>"
	echo "Example: $0 github.com/me/myproject"
	echo ""
	echo "Renames the Go module recorded in go.mod to <new-module-name>."
	echo "Project references (SQLite file, Badger dir, Swagger title, and"
	echo "entrypoint directory) use the last path segment of the new module name."
	exit 1
}

if [ $# -ne 1 ]; then
	usage
fi

if [ ! -f go.mod ]; then
	echo "Run this script from the Go module root (go.mod not found)." >&2
	exit 1
fi

old="$(awk '$1 == "module" { print $2; exit }' go.mod)"
if [ -z "$old" ]; then
	echo "No module directive found in go.mod." >&2
	exit 1
fi

new="$1"
old_name="${old##*/}"
new_name="${new##*/}"
old_title="$(tr '[:lower:]' '[:upper:]' <<<"${old_name:0:1}")${old_name:1}"
new_title="$(tr '[:lower:]' '[:upper:]' <<<"${new_name:0:1}")${new_name:1}"
old_cmd_name="$old_name"
if [ -d cmd/example ]; then
	old_cmd_name="example"
fi

if [ "$old" = "$new" ]; then
	echo "Old and new module names are identical. Nothing to do."
	exit 0
fi

echo "Renaming module '$old' -> '$new' (project name '$old_name' -> '$new_name')"

# 1. Update go.mod module line
go mod edit -module="$new"
echo "  updated go.mod"

# 2. Update import paths in repository .go files, excluding generated/vendor
#    dependencies and Git metadata.
find . -path './vendor' -prune -o -path './.git' -prune -o -type f -name '*.go' -exec sed -i "s|\"$old/|\"$new/|g" {} +
echo "  updated import paths in .go files"

# 3. Also check .proto files if any
if find . -name '*.proto' -print0 | xargs -0 grep -l "$old/" 2>/dev/null; then
	find . -name '*.proto' -exec sed -i "s|$old/|$new/|g" {} +
	echo "  updated .proto files"
fi

# 4. Update local-prefixes in golangci-lint config when present.
for f in .golangci.yml .golangci.yaml; do
	[ -f "$f" ] || continue
	sed -i "s|^\(\s*- \)$old\$|\1$new|" "$f"
	echo "  updated $f"
done

# 5. Update mockery package keys when a mockery config is present.
for f in .mockery.yaml .mockery.yml; do
	[ -f "$f" ] || continue
	sed -i \
		-e "s|^\(\s*\)$old:$|\1$new:|" \
		-e "s|^\(\s*\)$old/|\1$new/|" \
		"$f"
	echo "  updated $f"
done

# 6. Update the swagger @title annotation (source of truth for docs/, which
#    is generated — run `make swag` after this script to regenerate it)
if [ -f "cmd/$old_cmd_name/main.go" ]; then
	sed -i "s|@title           $old_title API|@title           $new_title API|" "cmd/$old_cmd_name/main.go"
	echo "  updated swagger @title in cmd/$old_cmd_name/main.go (run 'make swag' to regenerate docs/)"
fi

# 7. Rename the entrypoint directory when its project name changes.
if [ -d "cmd/$old_cmd_name" ] && [ "$old_cmd_name" != "$new_name" ]; then
	mv "cmd/$old_cmd_name" "cmd/$new_name"
	echo "  renamed cmd/$old_cmd_name -> cmd/$new_name"
fi

# 8. Update embedded-store project naming: SQLite file, Badger dir, and the
#    Makefile migrate targets across .env.example and CI.
for f in .env.example .github/workflows/ci.yml; do
		[ -f "$f" ] || continue
		sed -i \
			-e "s|^SQLITE_DSN=$old_name\.db|SQLITE_DSN=$new_name.db|" \
			-e "s|^BADGER_DIR=$old_name|BADGER_DIR=$new_name|" \
			"$f"
	done
echo "  updated .env.example, .github/workflows/ci.yml"

# 8. Update SQLite/Badger placeholders in every environment config.
for f in config/config_*.yaml; do
	[ -f "$f" ] || continue
	sed -i \
		-e "s|dsn: \"$old_name\.db\"|dsn: \"$new_name.db\"|" \
		-e "s|dir: \"$old_name\"|dir: \"$new_name\"|" \
		"$f"
done
if [ -f server/server_test.go ]; then
	sed -i "s|$old_name\.db|$new_name.db|g" server/server_test.go
fi
echo "  updated config environment files and SQLite test filename"

# 9. Update project documentation and the Docker build entrypoint. Markdown is
#    the source for project guidance and ADR prose; generated Swagger is handled
#    below through make swag when that tool is installed.
find . -path './vendor' -prune -o -path './.git' -prune -o -type f -name '*.md' -exec sed -i \
	-e "s|$old/|$new/|g" \
	-e "s|cmd/$old_cmd_name|cmd/$new_name|g" \
	-e "s|\\<$old_title\\>|$new_title|g" \
	-e "s|\\<$old_name\\>|$new_name|g" \
	{} +
for f in Dockerfile ../infra/Dockerfile.server; do
	[ -f "$f" ] || continue
	sed -i "s|cmd/$old_cmd_name|cmd/$new_name|g" "$f"
done
if [ -f server/server.go ]; then
	sed -i "s|\\<$old_title\\>|$new_title|g" server/server.go
fi
echo "  updated Markdown guidance and Dockerfile"

# 10. Update Makefile references to the entrypoint directory.
sed -i \
	-e "s|cmd/$old_cmd_name/main.go|cmd/$new_name/main.go|g" \
	-e "s|./cmd/$old_cmd_name/|./cmd/$new_name/|g" \
	Makefile
echo "  updated Makefile entrypoint references"

# 11. Regenerate generated Swagger when the tool is available. Never hand-edit
#     generated docs; otherwise leave an explicit follow-up for the caller.
if command -v swag >/dev/null 2>&1; then
	make swag
	echo "  regenerated docs/"
else
	echo "  swag not found; run 'make swag' to regenerate docs/"
fi

echo "Done. Run 'go build ./...' to verify the renamed module."
