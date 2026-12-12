# Compliance Toolkit

This directory provides a project-neutral structure for documenting legal and regulatory research.

It is not legal advice.

## Goals

- prefer official primary sources
- record jurisdiction and review date
- separate source facts from project interpretation
- turn findings into concrete engineering or product actions
- track unresolved questions
- review time-sensitive sources regularly

## Recommended structure

Each project may maintain:

- legal source registry
- processor/subprocessor register
- retention matrix
- DPIA screening
- release compliance checklist
- public transparency documents
- internal evidence and review records

## Templates

Files in `compliance/templates/`:

- `legal-sources.example.json` – legal source registry example
- `processor-register.csv` – processors and subprocessors (Art. 28 GDPR)
- `retention-matrix.csv` – retention periods
- `dpia-screening.md` – DPIA screening
- `processing-activities.csv` – record of processing activities (Art. 30 GDPR)
- `breach-register.csv` – personal data breach register (Art. 33/34 GDPR)
- `privacy-requests.csv` – data subject request register (reference only, no personal data)
- `privacy-response-templates.md` – neutral answer templates for privacy requests (German draft)

How to use them in a project: see the `datenschutz` skill, `platform/skills/datenschutz/SKILL.md`.

## Privacy

Do not store identity documents, customer case files, credentials or private legal correspondence in a public repository.

Use references to protected storage when evidence itself is sensitive.
