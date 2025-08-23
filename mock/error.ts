import { MockMethod } from 'vite-plugin-mock'

let access = 'admin'

export default [
  {
    url: '/api/500',
    method: 'get',
    statusCode: 500,
    response: {
      timestamp: 1513932555104,
      status: 500,
      error: 'error',
      message: 'error',
      path: '/base/category/list'
    }
  },
  {
    url: '/api/404',
    method: 'get',
    statusCode: 404,
    response: {
      timestamp: 1513932643431,
      status: 404,
      error: 'Not Found',
      message: 'No message available',
      path: '/base/category/list/2121212'
    }
  },
  {
    url: '/api/403',
    method: 'get',
    statusCode: 403,
    response: {
      timestamp: 1513932555104,
      status: 403,
      error: 'Forbidden',
      message: 'Forbidden',
      path: '/base/category/list'
    }
  },
  {
    url: '/api/401',
    method: 'get',
    statusCode: 401,
    response: {
      timestamp: 1513932555104,
      status: 401,
      error: 'Unauthorized',
      message: 'Unauthorized',
      path: '/base/category/list'
    }
  }
] as MockMethod[]