const testAuth = async () => {
  try {
    console.log('Testing normal user access to admin endpoint...');
    
    // First, let's create a normal user and get their token
    const loginResponse = await fetch('http://localhost:8000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'testuser@test.com',
        password: 'securepassword123'
      })
    });
    
    console.log('Login response status:', loginResponse.status);
    const loginData = await loginResponse.json();
    console.log('Login response body:', JSON.stringify(loginData, null, 2));
    
    if (loginData.token) {
      // Now try to access admin endpoint with this token
      const adminResponse = await fetch('http://localhost:8000/api/admin/users', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${loginData.token}`,
          'Content-Type': 'application/json',
        }
      });
      
      console.log('Admin endpoint response status:', adminResponse.status);
      const adminData = await adminResponse.json();
      console.log('Admin endpoint response body:', JSON.stringify(adminData, null, 2));
    }
    
  } catch (error) {
    console.error('Error:', error);
  }
};

testAuth();
