# SPDX-FileCopyrightText: 2026 Sebastien Rousseau
# SPDX-License-Identifier: Apache-2.0 OR MIT

ci: lint test check-package check-docs

lint:
	node scripts/lint.mjs

test:
	node --version
	npm test

build:
	node scripts/build.mjs

check-package:
	node scripts/check_package.mjs

check-docs:
	python3 scripts/check_docs.py
	python3 scripts/test_release_notes.py

demo:
	vhs .github/demo.tape

.PHONY: ci lint test build check-package check-docs demo
