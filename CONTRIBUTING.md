# Contributing to kube-surge-gate

Thank you for your interest in contributing to **kube-surge-gate**! We welcome bug reports, load-testing scenarios, KEDA/HPA scaling strategies, CDK/Kubernetes improvements, and documentation updates.

## Getting Started

1. **Fork** the repository and clone your fork locally.
2. Create a feature branch from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
3. Set up your local Python development environment:
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   pip install -r requirements-dev.txt
   pip install -r app/requirements.txt
   ```

## Local Verification

Run the test and validation suite before opening a pull request:

```bash
# Unit & integration tests (sample app, quality gate, benchmark report)
pytest -v

# Syntax check
python -m compileall app scripts cdk-python

# Benchmark report generation (simulated model)
python scripts/benchmark_report.py --simulate \
  --markdown docs/benchmark.md --html docs/benchmark.html

# CDK synth (Python)
(cd cdk-python && pip install -r requirements.txt && python app.py)

# CDK typecheck + synth (TypeScript)
(cd cdk-typescript && npm ci && npx tsc --noEmit && npx cdk synth)

# YAML & JMeter XML checks
yamllint -d relaxed k8s docker-compose.yml .github/workflows/ci.yml
python -c "import xml.etree.ElementTree as ET; ET.parse('jmeter/surge-test.jmx')"
```

## Pull Request Guidelines

- Follow **Conventional Commits** for PR titles (`feat:`, `fix:`, `docs:`, `test:`, `ci:`, `refactor:`, `chore:`, `perf:`, `security:`).
- Keep changes focused and atomic; include unit tests for any new gate logic, app behavior, or report metrics.
- Keep `cdk-python/` and `cdk-typescript/` in architectural parity when modifying the EKS landing zone.
- Never commit real AWS account IDs, secrets, credentials, or production `.jtl` captures containing sensitive data.
- Ensure all CI checks (`Python tests + lint`, `K8s manifests + JMeter plan validation`, `CDK Python synth`, `CDK TypeScript typecheck + synth`, `Docker builds`, `CodeQL`, `Trivy`, `Gitleaks`, `Dependency Review`, and `Conventional PR Title`) pass before requesting review.

## Good First Contributions

Look for issues tagged with [`good first issue`](https://github.com/RohitKarra/kube-surge-gate/labels/good%20first%20issue) or [`help wanted`](https://github.com/RohitKarra/kube-surge-gate/labels/help%20wanted). Comment on an issue if you'd like to claim it or discuss an approach before writing code.

## Code of Conduct

All contributors are expected to uphold our [Code of Conduct](CODE_OF_CONDUCT.md).
