#!/usr/bin/env python3
"""
Comprehensive Backend API Tests for Nova AI Virtual Assistant Portfolio
Tests all public and admin endpoints with proper authentication
"""

import requests
import json
import sys
from typing import Dict, Any, Optional

# Configuration
BASE_URL = "https://ai-gigs-marketplace.preview.emergentagent.com/api"
ADMIN_PASSWORD = "admin123"
EXPECTED_TOKEN = "sk-ai-portfolio-secret-token-2025"

# Test results tracking
test_results = {
    "passed": 0,
    "failed": 0,
    "tests": []
}

def log_test(name: str, passed: bool, details: str = ""):
    """Log test result"""
    status = "✅ PASS" if passed else "❌ FAIL"
    print(f"{status}: {name}")
    if details:
        print(f"   Details: {details}")
    
    test_results["tests"].append({
        "name": name,
        "passed": passed,
        "details": details
    })
    
    if passed:
        test_results["passed"] += 1
    else:
        test_results["failed"] += 1

def test_get_projects_list():
    """Test 1: GET /api/projects - should return array with auto-seeded projects"""
    try:
        response = requests.get(f"{BASE_URL}/projects", timeout=10)
        
        if response.status_code != 200:
            log_test("GET /api/projects (list)", False, f"Expected 200, got {response.status_code}")
            return None
        
        data = response.json()
        
        if not isinstance(data, list):
            log_test("GET /api/projects (list)", False, "Response is not an array")
            return None
        
        if len(data) == 0:
            log_test("GET /api/projects (list)", False, "Expected auto-seeded projects, got empty array")
            return None
        
        # Verify first project has required fields
        project = data[0]
        required_fields = ['id', 'title', 'description', 'category', 'tech', 'image', 'createdAt']
        missing_fields = [f for f in required_fields if f not in project]
        
        if missing_fields:
            log_test("GET /api/projects (list)", False, f"Missing fields: {missing_fields}")
            return None
        
        if not isinstance(project['tech'], list):
            log_test("GET /api/projects (list)", False, "tech field is not an array")
            return None
        
        log_test("GET /api/projects (list)", True, f"Returned {len(data)} projects with correct structure")
        return data
        
    except Exception as e:
        log_test("GET /api/projects (list)", False, f"Exception: {str(e)}")
        return None

def test_get_project_by_id(project_id: str):
    """Test 2: GET /api/projects/{id} - should return single project"""
    try:
        response = requests.get(f"{BASE_URL}/projects/{project_id}", timeout=10)
        
        if response.status_code != 200:
            log_test("GET /api/projects/:id (valid)", False, f"Expected 200, got {response.status_code}")
            return
        
        data = response.json()
        
        if not isinstance(data, dict):
            log_test("GET /api/projects/:id (valid)", False, "Response is not an object")
            return
        
        if data.get('id') != project_id:
            log_test("GET /api/projects/:id (valid)", False, f"Expected id {project_id}, got {data.get('id')}")
            return
        
        log_test("GET /api/projects/:id (valid)", True, f"Returned project with id {project_id}")
        
    except Exception as e:
        log_test("GET /api/projects/:id (valid)", False, f"Exception: {str(e)}")

def test_get_project_invalid_id():
    """Test 2b: GET /api/projects/{id} with invalid ID - should return 404"""
    try:
        fake_id = "00000000-0000-0000-0000-000000000000"
        response = requests.get(f"{BASE_URL}/projects/{fake_id}", timeout=10)
        
        if response.status_code != 404:
            log_test("GET /api/projects/:id (404)", False, f"Expected 404, got {response.status_code}")
            return
        
        log_test("GET /api/projects/:id (404)", True, "Correctly returned 404 for invalid ID")
        
    except Exception as e:
        log_test("GET /api/projects/:id (404)", False, f"Exception: {str(e)}")

def test_post_contact_valid():
    """Test 3: POST /api/contact with valid data"""
    try:
        payload = {
            "name": "John Doe",
            "email": "john.doe@example.com",
            "subject": "Test Inquiry",
            "message": "This is a test message from automated testing."
        }
        
        response = requests.post(f"{BASE_URL}/contact", json=payload, timeout=10)
        
        if response.status_code != 200:
            log_test("POST /api/contact (valid)", False, f"Expected 200, got {response.status_code}")
            return None
        
        data = response.json()
        
        if not data.get('ok'):
            log_test("POST /api/contact (valid)", False, "Response missing 'ok: true'")
            return None
        
        if not data.get('id'):
            log_test("POST /api/contact (valid)", False, "Response missing 'id' field")
            return None
        
        log_test("POST /api/contact (valid)", True, f"Contact submitted with id {data['id']}")
        return data['id']
        
    except Exception as e:
        log_test("POST /api/contact (valid)", False, f"Exception: {str(e)}")
        return None

def test_post_contact_missing_fields():
    """Test 3b: POST /api/contact with missing required fields - should return 400"""
    try:
        # Missing 'message' field
        payload = {
            "name": "Jane Doe",
            "email": "jane@example.com"
        }
        
        response = requests.post(f"{BASE_URL}/contact", json=payload, timeout=10)
        
        if response.status_code != 400:
            log_test("POST /api/contact (missing fields)", False, f"Expected 400, got {response.status_code}")
            return
        
        log_test("POST /api/contact (missing fields)", True, "Correctly returned 400 for missing fields")
        
    except Exception as e:
        log_test("POST /api/contact (missing fields)", False, f"Exception: {str(e)}")

def test_admin_login_valid():
    """Test 4: POST /api/admin/login with valid password"""
    try:
        payload = {"password": ADMIN_PASSWORD}
        response = requests.post(f"{BASE_URL}/admin/login", json=payload, timeout=10)
        
        if response.status_code != 200:
            log_test("POST /api/admin/login (valid)", False, f"Expected 200, got {response.status_code}")
            return None
        
        data = response.json()
        
        if not data.get('token'):
            log_test("POST /api/admin/login (valid)", False, "Response missing 'token' field")
            return None
        
        if data['token'] != EXPECTED_TOKEN:
            log_test("POST /api/admin/login (valid)", False, f"Expected token {EXPECTED_TOKEN}, got {data['token']}")
            return None
        
        log_test("POST /api/admin/login (valid)", True, f"Login successful, token received")
        return data['token']
        
    except Exception as e:
        log_test("POST /api/admin/login (valid)", False, f"Exception: {str(e)}")
        return None

def test_admin_login_invalid():
    """Test 5: POST /api/admin/login with invalid password - should return 401"""
    try:
        payload = {"password": "wrongpassword"}
        response = requests.post(f"{BASE_URL}/admin/login", json=payload, timeout=10)
        
        if response.status_code != 401:
            log_test("POST /api/admin/login (invalid)", False, f"Expected 401, got {response.status_code}")
            return
        
        log_test("POST /api/admin/login (invalid)", True, "Correctly returned 401 for invalid password")
        
    except Exception as e:
        log_test("POST /api/admin/login (invalid)", False, f"Exception: {str(e)}")

def test_create_project_no_auth():
    """Test 6: POST /api/projects without Authorization header - should return 401"""
    try:
        payload = {
            "title": "Test Project",
            "description": "Test description",
            "image": "https://example.com/image.jpg"
        }
        
        response = requests.post(f"{BASE_URL}/projects", json=payload, timeout=10)
        
        if response.status_code != 401:
            log_test("POST /api/projects (no auth)", False, f"Expected 401, got {response.status_code}")
            return
        
        log_test("POST /api/projects (no auth)", True, "Correctly returned 401 without auth")
        
    except Exception as e:
        log_test("POST /api/projects (no auth)", False, f"Exception: {str(e)}")

def test_create_project_with_auth(token: str):
    """Test 7: POST /api/projects with valid Bearer token"""
    try:
        payload = {
            "title": "AI Chatbot Integration",
            "description": "Advanced chatbot with NLP capabilities",
            "shortDescription": "Smart AI chatbot",
            "image": "https://example.com/chatbot.jpg",
            "category": "AI Solutions",
            "tech": ["Python", "TensorFlow", "FastAPI"],
            "liveUrl": "https://chatbot.example.com",
            "featured": True
        }
        
        headers = {"Authorization": f"Bearer {token}"}
        response = requests.post(f"{BASE_URL}/projects", json=payload, headers=headers, timeout=10)
        
        if response.status_code != 200:
            log_test("POST /api/projects (with auth)", False, f"Expected 200, got {response.status_code}")
            return None
        
        data = response.json()
        
        if not data.get('id'):
            log_test("POST /api/projects (with auth)", False, "Response missing 'id' field")
            return None
        
        if data.get('title') != payload['title']:
            log_test("POST /api/projects (with auth)", False, f"Title mismatch")
            return None
        
        log_test("POST /api/projects (with auth)", True, f"Project created with id {data['id']}")
        return data['id']
        
    except Exception as e:
        log_test("POST /api/projects (with auth)", False, f"Exception: {str(e)}")
        return None

def test_update_project(token: str, project_id: str):
    """Test 8: PUT /api/projects/{id} with valid token"""
    try:
        payload = {"title": "Updated AI Chatbot Integration"}
        headers = {"Authorization": f"Bearer {token}"}
        
        response = requests.put(f"{BASE_URL}/projects/{project_id}", json=payload, headers=headers, timeout=10)
        
        if response.status_code != 200:
            log_test("PUT /api/projects/:id (with auth)", False, f"Expected 200, got {response.status_code}")
            return
        
        data = response.json()
        
        if data.get('title') != payload['title']:
            log_test("PUT /api/projects/:id (with auth)", False, f"Title not updated correctly")
            return
        
        log_test("PUT /api/projects/:id (with auth)", True, f"Project updated successfully")
        
    except Exception as e:
        log_test("PUT /api/projects/:id (with auth)", False, f"Exception: {str(e)}")

def test_delete_project(token: str, project_id: str):
    """Test 9: DELETE /api/projects/{id} with valid token"""
    try:
        headers = {"Authorization": f"Bearer {token}"}
        response = requests.delete(f"{BASE_URL}/projects/{project_id}", headers=headers, timeout=10)
        
        if response.status_code != 200:
            log_test("DELETE /api/projects/:id (with auth)", False, f"Expected 200, got {response.status_code}")
            return
        
        data = response.json()
        
        if data.get('deleted') != 1:
            log_test("DELETE /api/projects/:id (with auth)", False, f"Expected deleted: 1, got {data.get('deleted')}")
            return
        
        log_test("DELETE /api/projects/:id (with auth)", True, f"Project deleted successfully")
        
    except Exception as e:
        log_test("DELETE /api/projects/:id (with auth)", False, f"Exception: {str(e)}")

def test_get_admin_messages_no_auth():
    """Test 10a: GET /api/admin/messages without token - should return 401"""
    try:
        response = requests.get(f"{BASE_URL}/admin/messages", timeout=10)
        
        if response.status_code != 401:
            log_test("GET /api/admin/messages (no auth)", False, f"Expected 401, got {response.status_code}")
            return
        
        log_test("GET /api/admin/messages (no auth)", True, "Correctly returned 401 without auth")
        
    except Exception as e:
        log_test("GET /api/admin/messages (no auth)", False, f"Exception: {str(e)}")

def test_get_admin_messages_with_auth(token: str, expected_message_id: Optional[str] = None):
    """Test 10b: GET /api/admin/messages with valid token"""
    try:
        headers = {"Authorization": f"Bearer {token}"}
        response = requests.get(f"{BASE_URL}/admin/messages", headers=headers, timeout=10)
        
        if response.status_code != 200:
            log_test("GET /api/admin/messages (with auth)", False, f"Expected 200, got {response.status_code}")
            return
        
        data = response.json()
        
        if not isinstance(data, list):
            log_test("GET /api/admin/messages (with auth)", False, "Response is not an array")
            return
        
        # Check if our test message is in the list
        if expected_message_id:
            found = any(msg.get('id') == expected_message_id for msg in data)
            if not found:
                log_test("GET /api/admin/messages (with auth)", False, f"Expected message {expected_message_id} not found")
                return
            
            log_test("GET /api/admin/messages (with auth)", True, f"Messages retrieved, found test message")
        else:
            log_test("GET /api/admin/messages (with auth)", True, f"Messages retrieved ({len(data)} messages)")
        
    except Exception as e:
        log_test("GET /api/admin/messages (with auth)", False, f"Exception: {str(e)}")

def main():
    """Run all backend tests"""
    print("=" * 80)
    print("NOVA AI PORTFOLIO - COMPREHENSIVE BACKEND API TESTS")
    print("=" * 80)
    print(f"Base URL: {BASE_URL}")
    print()
    
    # PUBLIC ENDPOINTS
    print("--- PUBLIC ENDPOINTS ---")
    
    # Test 1: Get projects list
    projects = test_get_projects_list()
    
    # Test 2: Get single project (valid and invalid)
    if projects and len(projects) > 0:
        test_get_project_by_id(projects[0]['id'])
    test_get_project_invalid_id()
    
    # Test 3: Contact form submission
    contact_id = test_post_contact_valid()
    test_post_contact_missing_fields()
    
    print()
    print("--- ADMIN AUTHENTICATION ---")
    
    # Test 4 & 5: Admin login
    token = test_admin_login_valid()
    test_admin_login_invalid()
    
    if not token:
        print("\n❌ CRITICAL: Admin login failed, cannot test protected endpoints")
        print_summary()
        return 1
    
    print()
    print("--- ADMIN PROTECTED ENDPOINTS ---")
    
    # Test 6: Create project without auth
    test_create_project_no_auth()
    
    # Test 7: Create project with auth
    new_project_id = test_create_project_with_auth(token)
    
    # Test 8: Update project
    if new_project_id:
        test_update_project(token, new_project_id)
    
    # Test 9: Delete project
    if new_project_id:
        test_delete_project(token, new_project_id)
    
    # Test 10: Get admin messages
    test_get_admin_messages_no_auth()
    test_get_admin_messages_with_auth(token, contact_id)
    
    print()
    print_summary()
    
    return 0 if test_results["failed"] == 0 else 1

def print_summary():
    """Print test summary"""
    print("=" * 80)
    print("TEST SUMMARY")
    print("=" * 80)
    print(f"Total Tests: {test_results['passed'] + test_results['failed']}")
    print(f"✅ Passed: {test_results['passed']}")
    print(f"❌ Failed: {test_results['failed']}")
    print()
    
    if test_results["failed"] > 0:
        print("FAILED TESTS:")
        for test in test_results["tests"]:
            if not test["passed"]:
                print(f"  - {test['name']}: {test['details']}")
    else:
        print("🎉 ALL TESTS PASSED!")
    
    print("=" * 80)

if __name__ == "__main__":
    sys.exit(main())
