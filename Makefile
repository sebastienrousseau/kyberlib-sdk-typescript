ci: test check-docs

test:
	node --version
	npm test

check-docs:
	python3 scripts/check_docs.py

demo:
	vhs .github/demo.tape

.PHONY: ci test check-docs demo
