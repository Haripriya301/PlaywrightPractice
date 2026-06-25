import { test, expect } from "@playwright/test";

test('@API GET request - fetch users', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users');
  expect(response.ok()).toBeTruthy();
  console.log(response.status())
  const body = await response.json();
  expect(body.length).toBeGreaterThan(0);
});


test('@API POST request - Create User', async ({ request }) => {

  const response = await request.post('https://jsonplaceholder.typicode.com/users', {  
    data: {
      name: 'John Doe',
      email: 'john@example.com'
    }
  });

  // Validate status code
  expect(response.status()).toBe(201);

  // Validate response body
  const responseBody = await response.json();
  console.log(responseBody);

  expect(responseBody.name).toBe('John Doe');
});

test('PATCH request - update User', async ({ request }) => {

  const response = await request.post('https://jsonplaceholder.typicode.com/users', {  
    data: {
      
      email: 'updatedjohn@example.com'
    }
  });

  // Validate status code
  expect(response.status()).toBe(200);

  // Validate response body
  const responseBody = await response.json();

  expect(responseBody.email).toBe('updatedjohn@example.com');
});

test('PUT request - update entire User', async ({ request }) => {

  const response = await request.put('https://jsonplaceholder.typicode.com/users', {  
    data: {
      
      name: 'john doe updated',
      email: 'johnupdated@example.com'
    }
  });

  // Validate status code
  expect(response.status()).toBe(200);

  // Validate response body
  const responseBody = await response.json();
  expect(responseBody.name).toBe('john doe updated');
  expect(responseBody.email).toBe('updatedjohn@example.com');
});

test('delete request - delete User', async ({ request }) => {

  const response = await request.delete('https://jsonplaceholder.typicode.com/users');

  // Validate status code
  expect(response.status()).toBe(200);
  //some API return 204 (no content) for successful deletion
  //if this returns 204, this is failed
});