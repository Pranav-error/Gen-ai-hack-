import requests
import sys
import json
from datetime import datetime, timedelta

class MindWellAPITester:
    def __init__(self, base_url="http://localhost:8001"):
        self.base_url = base_url
        self.token = None
        self.user_id = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_user_email = f"test_user_{datetime.now().strftime('%H%M%S')}@mindwell.com"
        self.test_user_password = "TestPass123!"

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if headers:
            test_headers.update(headers)
        
        if self.token and 'Authorization' not in test_headers:
            test_headers['Authorization'] = f'Bearer {self.token}'

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2, default=str)[:200]}...")
                    return True, response_data
                except:
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    print(f"   Error: {error_data}")
                except:
                    print(f"   Error: {response.text}")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_health_check(self):
        """Test health check endpoint"""
        return self.run_test("Health Check", "GET", "api/health", 200)

    def test_user_registration(self):
        """Test user registration"""
        user_data = {
            "email": self.test_user_email,
            "password": self.test_user_password,
            "name": "Test User",
            "age": 25,
            "gender": "Other"
        }
        
        success, response = self.run_test("User Registration", "POST", "api/register", 200, user_data)
        if success and 'access_token' in response:
            self.token = response['access_token']
            if 'user' in response:
                self.user_id = response['user'].get('id')
            print(f"   Token obtained: {self.token[:20]}...")
            return True
        return False

    def test_user_login(self):
        """Test user login"""
        login_data = {
            "email": self.test_user_email,
            "password": self.test_user_password
        }
        
        success, response = self.run_test("User Login", "POST", "api/login", 200, login_data)
        if success and 'access_token' in response:
            self.token = response['access_token']
            if 'user' in response:
                self.user_id = response['user'].get('id')
            return True
        return False

    def test_get_current_user(self):
        """Test getting current user info"""
        return self.run_test("Get Current User", "GET", "api/me", 200)

    def test_dashboard_stats(self):
        """Test dashboard stats endpoint"""
        return self.run_test("Dashboard Stats", "GET", "api/dashboard-stats", 200)

    def test_create_assessment(self):
        """Test creating a mental health assessment"""
        assessment_data = {
            "assessment_type": "GAD-7",
            "responses": {
                "q1": 2,
                "q2": 1,
                "q3": 3,
                "q4": 2,
                "q5": 1,
                "q6": 2,
                "q7": 1
            },
            "score": 12,
            "severity": "Moderate"
        }
        
        return self.run_test("Create Assessment", "POST", "api/assessments", 200, assessment_data)

    def test_get_assessments(self):
        """Test getting user assessments"""
        return self.run_test("Get User Assessments", "GET", "api/assessments", 200)

    def test_get_resources(self):
        """Test getting resources"""
        success1, _ = self.run_test("Get All Resources", "GET", "api/resources", 200)
        success2, _ = self.run_test("Get Blog Resources", "GET", "api/resources?resource_type=blog", 200)
        return success1 and success2

    def test_community_posts(self):
        """Test community functionality"""
        # Get existing posts
        success1, _ = self.run_test("Get Community Posts", "GET", "api/community", 200)
        
        # Create a new post
        post_data = {
            "title": "Test Community Post",
            "content": "This is a test post for the community feature.",
            "tags": ["test", "community"]
        }
        success2, _ = self.run_test("Create Community Post", "POST", "api/community", 200, post_data)
        
        return success1 and success2

    def test_appointments(self):
        """Test appointment booking"""
        # Get existing appointments
        success1, _ = self.run_test("Get User Appointments", "GET", "api/appointments", 200)
        
        # Book a new appointment
        appointment_data = {
            "doctor_name": "Dr. Test Therapist",
            "appointment_date": (datetime.now() + timedelta(days=7)).isoformat(),
            "appointment_type": "Therapy Session"
        }
        success2, _ = self.run_test("Book Appointment", "POST", "api/appointments", 200, appointment_data)
        
        return success1 and success2

    def test_ai_chat(self):
        """Test AI wellness chat"""
        chat_data = {
            "message": "Hello, I'm feeling a bit anxious today. Can you help me?"
        }
        
        print(f"\n🔍 Testing AI Wellness Chat...")
        print(f"   This may take a few seconds for AI response...")
        
        return self.run_test("AI Wellness Chat", "POST", "api/chat", 200, chat_data)

def main():
    print("🚀 Starting MindWell API Testing...")
    print("=" * 50)
    
    tester = MindWellAPITester()
    
    # Test sequence
    tests = [
        ("Health Check", tester.test_health_check),
        ("User Registration", tester.test_user_registration),
        ("User Login", tester.test_user_login),
        ("Get Current User", tester.test_get_current_user),
        ("Dashboard Stats", tester.test_dashboard_stats),
        ("Mental Health Assessment", tester.test_create_assessment),
        ("Get Assessments", tester.test_get_assessments),
        ("Resources Hub", tester.test_get_resources),
        ("Community Posts", tester.test_community_posts),
        ("Appointment Booking", tester.test_appointments),
        ("AI Wellness Chat", tester.test_ai_chat),
    ]
    
    failed_tests = []
    
    for test_name, test_func in tests:
        try:
            success = test_func()
            if not success:
                failed_tests.append(test_name)
        except Exception as e:
            print(f"❌ {test_name} failed with exception: {str(e)}")
            failed_tests.append(test_name)
    
    # Print final results
    print("\n" + "=" * 50)
    print("📊 FINAL TEST RESULTS")
    print("=" * 50)
    print(f"Tests Run: {tester.tests_run}")
    print(f"Tests Passed: {tester.tests_passed}")
    print(f"Tests Failed: {tester.tests_run - tester.tests_passed}")
    print(f"Success Rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%")
    
    if failed_tests:
        print(f"\n❌ Failed Tests:")
        for test in failed_tests:
            print(f"   - {test}")
    else:
        print(f"\n✅ All tests passed!")
    
    return 0 if len(failed_tests) == 0 else 1

if __name__ == "__main__":
    sys.exit(main())