#!/usr/bin/env python3
"""
Backend API Test Suite for Kang Clone Portfolio
Tests all FastAPI endpoints with /api prefix
"""

import requests
import json
import uuid
from datetime import datetime
from typing import Dict, Any

# Base URL from frontend/.env
BASE_URL = "https://kang-clone-dev.preview.emergentagent.com/api"

class BackendTester:
    def __init__(self):
        self.session = requests.Session()
        self.test_results = []
        
    def log_test(self, test_name: str, success: bool, details: str = ""):
        """Log test result"""
        status = "✅ PASS" if success else "❌ FAIL"
        self.test_results.append({
            "test": test_name,
            "status": status,
            "success": success,
            "details": details
        })
        print(f"{status}: {test_name}")
        if details:
            print(f"   Details: {details}")
    
    def test_health_endpoint(self):
        """Test 1: Health endpoint GET /api/"""
        try:
            response = self.session.get(f"{BASE_URL}/")
            if response.status_code == 200:
                data = response.json()
                if data.get("message") == "Hello World":
                    self.log_test("Health Endpoint", True, f"Response: {data}")
                else:
                    self.log_test("Health Endpoint", False, f"Wrong message: {data}")
            else:
                self.log_test("Health Endpoint", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Health Endpoint", False, f"Exception: {str(e)}")
    
    def test_bootstrap_endpoints(self):
        """Test 2: Bootstrap endpoints - profile, projects, skills, experience"""
        
        # Test Profile
        try:
            response = self.session.get(f"{BASE_URL}/profile")
            if response.status_code == 200:
                profile = response.json()
                if "name" in profile and "role" in profile:
                    self.log_test("Bootstrap Profile", True, f"Profile name: {profile.get('name')}")
                else:
                    self.log_test("Bootstrap Profile", False, f"Missing required fields: {profile}")
            else:
                self.log_test("Bootstrap Profile", False, f"Status: {response.status_code}")
        except Exception as e:
            self.log_test("Bootstrap Profile", False, f"Exception: {str(e)}")
        
        # Test Projects
        try:
            response = self.session.get(f"{BASE_URL}/projects")
            if response.status_code == 200:
                projects = response.json()
                if len(projects) >= 3:
                    self.log_test("Bootstrap Projects", True, f"Found {len(projects)} projects")
                else:
                    self.log_test("Bootstrap Projects", False, f"Only {len(projects)} projects, need >=3")
            else:
                self.log_test("Bootstrap Projects", False, f"Status: {response.status_code}")
        except Exception as e:
            self.log_test("Bootstrap Projects", False, f"Exception: {str(e)}")
        
        # Test Skills
        try:
            response = self.session.get(f"{BASE_URL}/skills")
            if response.status_code == 200:
                skills = response.json()
                if len(skills) >= 5:
                    self.log_test("Bootstrap Skills", True, f"Found {len(skills)} skills")
                else:
                    self.log_test("Bootstrap Skills", False, f"Only {len(skills)} skills, need >=5")
            else:
                self.log_test("Bootstrap Skills", False, f"Status: {response.status_code}")
        except Exception as e:
            self.log_test("Bootstrap Skills", False, f"Exception: {str(e)}")
        
        # Test Experience
        try:
            response = self.session.get(f"{BASE_URL}/experience")
            if response.status_code == 200:
                experience = response.json()
                if len(experience) >= 2:
                    self.log_test("Bootstrap Experience", True, f"Found {len(experience)} experience entries")
                else:
                    self.log_test("Bootstrap Experience", False, f"Only {len(experience)} experience entries, need >=2")
            else:
                self.log_test("Bootstrap Experience", False, f"Status: {response.status_code}")
        except Exception as e:
            self.log_test("Bootstrap Experience", False, f"Exception: {str(e)}")
    
    def test_projects_crud(self):
        """Test 3: Projects CRUD operations"""
        test_project_id = str(uuid.uuid4())
        
        # CREATE - POST /api/projects
        project_data = {
            "id": test_project_id,
            "title": "Test Project API",
            "description": "Testing CRUD operations for projects endpoint",
            "tags": ["Python", "FastAPI", "Testing"],
            "link": "https://github.com/test/project",
            "created_at": datetime.utcnow().isoformat()
        }
        
        try:
            response = self.session.post(f"{BASE_URL}/projects", json=project_data)
            if response.status_code == 201:
                created_project = response.json()
                if created_project.get("id") == test_project_id:
                    self.log_test("Projects CREATE", True, f"Created project with ID: {test_project_id}")
                else:
                    self.log_test("Projects CREATE", False, f"ID mismatch: expected {test_project_id}, got {created_project.get('id')}")
            else:
                self.log_test("Projects CREATE", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Projects CREATE", False, f"Exception: {str(e)}")
        
        # UPDATE - PUT /api/projects/{id}
        update_data = {
            "description": "Updated description for testing PUT endpoint functionality"
        }
        
        try:
            response = self.session.put(f"{BASE_URL}/projects/{test_project_id}", json=update_data)
            if response.status_code == 200:
                updated_project = response.json()
                if updated_project.get("description") == update_data["description"]:
                    self.log_test("Projects UPDATE", True, f"Successfully updated project description")
                else:
                    self.log_test("Projects UPDATE", False, f"Description not updated properly")
            else:
                self.log_test("Projects UPDATE", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Projects UPDATE", False, f"Exception: {str(e)}")
        
        # DELETE - DELETE /api/projects/{id}
        try:
            response = self.session.delete(f"{BASE_URL}/projects/{test_project_id}")
            if response.status_code == 204:
                self.log_test("Projects DELETE", True, f"Successfully deleted project")
                
                # Verify deletion by trying to get the project
                verify_response = self.session.get(f"{BASE_URL}/projects")
                if verify_response.status_code == 200:
                    projects = verify_response.json()
                    deleted_project = next((p for p in projects if p.get("id") == test_project_id), None)
                    if deleted_project is None:
                        self.log_test("Projects DELETE Verification", True, "Project successfully removed from list")
                    else:
                        self.log_test("Projects DELETE Verification", False, "Project still exists after deletion")
            else:
                self.log_test("Projects DELETE", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Projects DELETE", False, f"Exception: {str(e)}")
    
    def test_messages_endpoint(self):
        """Test 4: Messages POST endpoint"""
        message_data = {
            "name": "Ahmad Tester",
            "email": "ahmad.tester@example.com",
            "message": "Halo Kang Clone, saya tertarik dengan portfolio Anda. Apakah bisa diskusi lebih lanjut tentang proyek web development?"
        }
        
        try:
            response = self.session.post(f"{BASE_URL}/messages", json=message_data)
            if response.status_code == 201:
                created_message = response.json()
                if (created_message.get("name") == message_data["name"] and 
                    created_message.get("email") == message_data["email"] and
                    created_message.get("message") == message_data["message"] and
                    "id" in created_message):
                    self.log_test("Messages CREATE", True, f"Created message with ID: {created_message.get('id')}")
                else:
                    self.log_test("Messages CREATE", False, f"Response data mismatch: {created_message}")
            else:
                self.log_test("Messages CREATE", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("Messages CREATE", False, f"Exception: {str(e)}")
    
    def test_ai_endpoints(self):
        """Test 5: AI stub endpoints"""
        
        # Test AI Chat
        chat_data = {
            "sessionId": str(uuid.uuid4()),
            "message": "siapa kamu?"
        }
        
        try:
            response = self.session.post(f"{BASE_URL}/ai/chat", json=chat_data)
            if response.status_code == 200:
                chat_response = response.json()
                if (chat_response.get("sessionId") == chat_data["sessionId"] and
                    "reply" in chat_response and
                    chat_response.get("meta", {}).get("mock") == True):
                    self.log_test("AI Chat", True, f"Reply: {chat_response.get('reply')[:50]}...")
                else:
                    self.log_test("AI Chat", False, f"Response format incorrect: {chat_response}")
            else:
                self.log_test("AI Chat", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("AI Chat", False, f"Exception: {str(e)}")
        
        # Test AI Summarize Project
        summarize_data = {
            "title": "Portfolio Website",
            "description": "A modern portfolio website built with React and FastAPI, featuring responsive design, dark mode, and contact form integration with email notifications.",
            "tags": ["React", "FastAPI", "MongoDB", "Tailwind"]
        }
        
        try:
            response = self.session.post(f"{BASE_URL}/ai/summarize_project", json=summarize_data)
            if response.status_code == 200:
                summarize_response = response.json()
                if "improved" in summarize_response and len(summarize_response["improved"]) > 0:
                    self.log_test("AI Summarize Project", True, f"Improved: {summarize_response['improved'][:100]}...")
                else:
                    self.log_test("AI Summarize Project", False, f"No improved text returned: {summarize_response}")
            else:
                self.log_test("AI Summarize Project", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("AI Summarize Project", False, f"Exception: {str(e)}")
        
        # Test AI Reply Contact
        reply_data = {
            "name": "Budi Santoso",
            "email": "budi.santoso@company.com",
            "message": "Saya ingin menawarkan proyek web development untuk perusahaan kami. Apakah Anda tersedia untuk diskusi?"
        }
        
        try:
            response = self.session.post(f"{BASE_URL}/ai/reply_contact", json=reply_data)
            if response.status_code == 200:
                reply_response = response.json()
                if "draft" in reply_response and len(reply_response["draft"]) > 0:
                    self.log_test("AI Reply Contact", True, f"Draft: {reply_response['draft'][:100]}...")
                else:
                    self.log_test("AI Reply Contact", False, f"No draft returned: {reply_response}")
            else:
                self.log_test("AI Reply Contact", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("AI Reply Contact", False, f"Exception: {str(e)}")
    
    def run_all_tests(self):
        """Run all backend tests"""
        print("=" * 60)
        print("KANG CLONE BACKEND API TEST SUITE")
        print("=" * 60)
        print(f"Testing against: {BASE_URL}")
        print()
        
        self.test_health_endpoint()
        print()
        
        self.test_bootstrap_endpoints()
        print()
        
        self.test_projects_crud()
        print()
        
        self.test_messages_endpoint()
        print()
        
        self.test_ai_endpoints()
        print()
        
        # Summary
        print("=" * 60)
        print("TEST SUMMARY")
        print("=" * 60)
        
        passed = sum(1 for result in self.test_results if result["success"])
        total = len(self.test_results)
        
        print(f"Total Tests: {total}")
        print(f"Passed: {passed}")
        print(f"Failed: {total - passed}")
        print(f"Success Rate: {(passed/total)*100:.1f}%")
        print()
        
        # Show failed tests
        failed_tests = [result for result in self.test_results if not result["success"]]
        if failed_tests:
            print("FAILED TESTS:")
            for test in failed_tests:
                print(f"❌ {test['test']}: {test['details']}")
        else:
            print("🎉 ALL TESTS PASSED!")
        
        return passed == total

if __name__ == "__main__":
    tester = BackendTester()
    success = tester.run_all_tests()
    exit(0 if success else 1)