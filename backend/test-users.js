import axios from 'axios';

const API_BASE = 'http://localhost:4000/api';

// Test users data
const testUsers = [
  {
    name: 'System Administrator User Account',
    email: 'admin@storerating.com',
    password: 'AdminPass123!',
    address: '123 Admin Street, Admin City, AC 12345',
    role: 'admin'
  },
  {
    name: 'Regular Customer User Account',
    email: 'user@storerating.com', 
    password: 'UserPass123!',
    address: '456 User Avenue, User Town, UT 67890',
    role: 'user'
  },
  {
    name: 'Store Owner Business Account',
    email: 'owner@storerating.com',
    password: 'OwnerPass123!',
    address: '789 Business Boulevard, Commerce City, CC 11111',
    role: 'store_owner',
    storeName: 'Amazing Electronics Store and Technology Center',
    storeAddress: '789 Business Boulevard, Commerce City, CC 11111'
  },
  {
    name: 'Another Regular Customer Account',
    email: 'customer2@storerating.com',
    password: 'Customer123!',
    address: '321 Customer Lane, Shopping District, SD 22222',
    role: 'user'
  },
  {
    name: 'Second Store Owner Business',
    email: 'store2@storerating.com',
    password: 'Store123Pass!',
    address: '555 Retail Road, Market Place, MP 33333',
    role: 'store_owner',
    storeName: 'Premium Fashion Boutique and Accessories',
    storeAddress: '555 Retail Road, Market Place, MP 33333'
  }
];

// Function to register users
async function registerUsers() {
  console.log('🚀 Starting user registration test...\n');
  
  for (let i = 0; i < testUsers.length; i++) {
    const user = testUsers[i];
    console.log(`📝 Registering user ${i + 1}/${testUsers.length}: ${user.name} (${user.role})`);
    
    try {
      const response = await axios.post(`${API_BASE}/auth/register`, user);
      console.log(`✅ Success: ${user.email} registered`);
      console.log(`   Token: ${response.data.token.substring(0, 20)}...`);
      console.log(`   User ID: ${response.data._id}`);
      if (user.role === 'store_owner') {
        console.log(`   Store: ${user.storeName}`);
      }
      console.log('');
    } catch (error) {
      if (error.response) {
        console.log(`❌ Error: ${error.response.data.message || 'Registration failed'}`);
        if (error.response.data.errors) {
          error.response.data.errors.forEach(err => {
            console.log(`   - ${err.msg}`);
          });
        }
      } else {
        console.log(`❌ Network Error: ${error.message}`);
      }
      console.log('');
    }
  }
}

// Function to test login
async function testLogin() {
  console.log('\n🔐 Testing login functionality...\n');
  
  const loginTests = [
    { email: 'admin@storerating.com', password: 'AdminPass123!', role: 'admin' },
    { email: 'user@storerating.com', password: 'UserPass123!', role: 'user' },
    { email: 'owner@storerating.com', password: 'OwnerPass123!', role: 'store_owner' }
  ];
  
  for (const login of loginTests) {
    console.log(`🔑 Testing login: ${login.email} (${login.role})`);
    
    try {
      const response = await axios.post(`${API_BASE}/auth/login`, {
        email: login.email,
        password: login.password
      });
      
      console.log(`✅ Login successful for ${login.role}`);
      console.log(`   Name: ${response.data.name}`);
      console.log(`   Role: ${response.data.role}`);
      if (response.data.storeName) {
        console.log(`   Store: ${response.data.storeName}`);
      }
      console.log('');
    } catch (error) {
      console.log(`❌ Login failed: ${error.response?.data?.message || error.message}`);
      console.log('');
    }
  }
}

// Function to test API health
async function testAPIHealth() {
  console.log('🏥 Testing API health...\n');
  
  try {
    const response = await axios.get(`${API_BASE}/health`);
    console.log('✅ API Health Check Passed');
    console.log(`   Status: ${response.data.message}`);
    console.log(`   Environment: ${response.data.environment}`);
    console.log(`   Timestamp: ${response.data.timestamp}`);
    console.log('');
  } catch (error) {
    console.log(`❌ API Health Check Failed: ${error.message}`);
    console.log('');
  }
}

// Main execution function
async function runTests() {
  console.log('🧪 Store Rating App - Database Test Script');
  console.log('==========================================\n');
  
  // Test API health first
  await testAPIHealth();
  
  // Register test users
  await registerUsers();
  
  // Test login functionality
  await testLogin();
  
  console.log('✨ Test script completed!');
  console.log('\n📊 Summary:');
  console.log('- Created admin, user, and store owner accounts');
  console.log('- Tested authentication for all roles');
  console.log('- Verified database connectivity');
  console.log('\n🌐 You can now test the frontend at: http://localhost:5173');
  console.log('📝 Use the credentials above to login with different roles');
}

// Run the tests
runTests().catch(console.error);
