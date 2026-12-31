"""Keep the retired VPS release out of the local demo workflow."""
from pathlib import Path

import yaml

here = Path(__file__).resolve().parent
workflow = yaml.safe_load((here.parents[1] / ".github/workflows/images.yml").read_text())
assert workflow["permissions"] == {"contents": "read"}
assert "deploy" not in workflow["jobs"]
for job in workflow["jobs"].values():
    assert "environment" not in job and "permissions" not in job
    for step in job["steps"]:
        assert not step.get("with", {}).get("push")
        assert "docker push" not in step.get("run", "")
        assert "secrets." not in str(step)

services = yaml.safe_load((here / "compose.yaml").read_text())["services"]
assert services["api"]["environment"]["ENABLE_MOCK_API"] == "true"
for part, port in (("api", 8400), ("web", 3300)):
    service = services[part]
    assert service["ports"] == [f"127.0.0.1:{port}:8080"]
    assert "build" not in service
    assert service["image"] == f"localhost/shells_{part}:latest"
