# Security

This project is in initial development. Only the latest public code is in scope for security reports; there is no guaranteed response or support SLA.

For a suspected vulnerability, use the repository's private vulnerability reporting feature (Security > Report a vulnerability) if available. Otherwise open a public issue only asking for a private reporting channel, without exploit details or confidential data. Include a reproducible example, affected version or commit, expected impact and proposed mitigation once a private channel is available.

The demo processes user-entered data in memory and does not intentionally send it to external services. The browser is used with user-supplied values; do not enter confidential information on an untrusted deployment. Do not submit credentials, private supplier quotes, personal data or real customer records in issues, tests or pull requests.

Maintainers should inspect diffs, avoid unnecessary dependencies, review changes to input validation and run tests before merging.
