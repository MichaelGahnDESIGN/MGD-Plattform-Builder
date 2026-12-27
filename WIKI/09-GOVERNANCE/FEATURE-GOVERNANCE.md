# Feature Governance

Every significant feature should answer the same questions.

## Product

- purpose
- users
- scope
- cost/storage/support impact

## Data & Privacy

- personal data
- purpose
- retention
- deletion
- visibility
- data-subject rights
- DPIA screening

## Security

- authentication
- authorization
- abuse
- rate limits
- secrets
- audit
- safe failure
- recovery

## Compliance

- markets/jurisdictions
- sector/platform rules
- youth/accessibility/consumer impact

## Operations

- monitoring
- backup
- migration
- rollback
- staging
- feature flag

## Documentation

- user/admin docs
- agent docs
- task tracking
- changelog

Template: `templates/FEATURE-GOVERNANCE.md`

## Risk-based implementation and evidence
Use the existing project playbook and governance gates, not a second framework. For reversible prototypes a narrowly scoped check may suffice; for authentication, permissions, payment, personal data, production migration and competitive systems require explicit contracts, role/negative tests, verified data boundaries, actual regression evidence and applicable privacy/security/release gates. Missing evidence is NOT ASSESSED, never a pass. Separate test fixtures from live data, static validation from runtime proof, and valid change from deployment authorization. See [MGD GameDev selective workflow](https://github.com/MichaelGahnDESIGN/MGD-GameDev-Skill/blob/main/skills/mgd-gamedev/references/studio-research.md#selective-studio-workflow) for game-related adaptations; no upstream hooks, agent installation or cost. Mandatory checks and companion pins remain unchanged.
