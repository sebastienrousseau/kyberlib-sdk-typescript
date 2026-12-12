# SPDX-FileCopyrightText: 2026 Sebastien Rousseau
# SPDX-License-Identifier: Apache-2.0 OR MIT

ci: lint test check-docs

lint:
	node scripts/lint.mjs

test:
	node --version
	npm test

check-docs:
	python3 scripts/check_docs.py

demo:
	vhs .github/demo.tape

.PHONY: ci lint test check-docs demo
