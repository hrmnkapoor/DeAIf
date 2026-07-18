"""
Phase 0 sanity test — confirms the FastAPI app starts up and the
health-check endpoint responds. Feature-specific tests will be added
alongside each feature in later phases.
"""

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_check():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"
