.PHONY: test validate serve deploy-check

test:
	npm test

validate:
	npm run validate

serve:
	npm run docs:serve

deploy-check:
	npm run deploy:check
