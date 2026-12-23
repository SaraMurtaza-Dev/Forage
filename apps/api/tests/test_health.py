import unittest
from fastapi.testclient import TestClient

from fridge_chef.main import app


class TestHealthEndpoints(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)

    def test_root_returns_ok(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertEqual(payload["status"], "ok")

    def test_health_returns_healthy(self):
        response = self.client.get("/health")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"status": "healthy"})

    def test_scan_requires_input(self):
        response = self.client.post("/scan")
        self.assertEqual(response.status_code, 400)


if __name__ == "__main__":
    unittest.main()
