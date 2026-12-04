ci:
	node --version

check-docs:
	python3 scripts/check_docs.py

demo:
	vhs .github/demo.tape
