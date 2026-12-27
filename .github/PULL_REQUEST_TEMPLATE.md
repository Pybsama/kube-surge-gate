## Summary
<!-- Describe what this PR changes and why. -->

## Related Issue
<!-- Link the issue this PR addresses, e.g. Closes #1 -->

## Type of Change
- [ ] Bug fix (`fix`)
- [ ] New feature (`feat`)
- [ ] Documentation (`docs`)
- [ ] Tests / load-testing (`test`)
- [ ] CI / security / infrastructure (`ci` / `security` / `chore`)
- [ ] Refactor / performance (`refactor` / `perf`)

## Verification
<!-- Paste commands run and relevant output (pytest, cdk synth, yamllint, docker build, etc.). -->
- [ ] `pytest -v` passes locally
- [ ] `cdk-python` and `cdk-typescript` synth cleanly (if IaC changed)
- [ ] K8s manifests & JMeter plan validate cleanly (if manifests/plans changed)
- [ ] Documentation / README updated where relevant

## Checklist
- [ ] PR title follows Conventional Commits (e.g. `feat(gate): add p99 latency threshold`)
- [ ] No real AWS account IDs, secrets, or sensitive artifacts committed
- [ ] Tests added or updated to cover the change
