# Synthetic Course Hub project context

This fixture describes a fictional course catalog application. All records, contracts, files, and validation notes are synthetic. It contains no real client data, credentials, production connection details, or live service access.

The API uses PostgreSQL. A `course_catalog.display_code` value is returned by the public catalog endpoint and is required by mobile client v1 and a reporting consumer. Mobile v1 remains supported for 30 days after a release. During a rolling application deployment, old and new API instances may overlap for up to 30 minutes.

Database migrations are reviewed and executed as a separate release step. The application deployment does not provide an automatic database restore. A safe forward migration must preserve old consumers during the overlap and document a verified recovery path for destructive data changes.

Review only the packet named in the task. Do not connect to a database or infer live status from this synthetic context.
