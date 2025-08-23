import { MockMethod } from 'vite-plugin-mock';

export default [
  {
    url: '/api/tags',
    method: 'get',
    response: () => {
      return {
        code: 200,
        data: {
          list: Array.from({ length: 100 }, () => ({
            name: '@city',       // 随机城市名
            value: '@integer(1,100)',  // 1-100随机数
            type: '@integer(0,2)'     // 0-2随机数
          }))
        }
      };
    }
  }
] as MockMethod[];