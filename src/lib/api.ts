// This is a placeholder for the API client.
// In a real application, you would use a library like axios or fetch
// to make requests to your backend.

export const api = {
  get: async (url: string) => {
    console.log(`Making GET request to ${url}`);
    // Mock data for demonstration
    if (url === '/enrollments?status=active') {
      return Promise.resolve([]);
    }
    if (url === '/courses/recommendations') {
      return Promise.resolve([]);
    }
    return Promise.resolve([]);
  },
  post: async (url: string, data: any) => {
    console.log(`Making POST request to ${url} with data:`, data);
    return Promise.resolve({ success: true });
  }
};
