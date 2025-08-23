import { MockMethod } from 'vite-plugin-mock'

export default [
  {
    url: '/api/auth_routes',
    method: 'get',
    response: () => {
      return {
        '/form/advanced-form': { 
          authority: ['admin', 'user'] 
        }
      };
    }
  }
] as MockMethod[]