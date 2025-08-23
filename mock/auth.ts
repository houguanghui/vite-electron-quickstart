import { MockMethod } from 'vite-plugin-mock'

let access = 'admin'

export default [
  // 登录
  {
    url: '/api/login/account',
    method: 'post',
    response: ({ body }) => {
      const { password, username, type } = body;
      
      if (password === '123456' && username === 'admin') {
        access = 'admin';
        return { status: 'ok', type, currentAuthority: 'admin', accessToken: "Bearer " + "123456" };
      }
      
      if (password === 'ant.design' && username === 'user') {
        access = 'user';
        return { status: 'ok', type, currentAuthority: 'user' };
      }
      
      if (type === 'mobile') {
        access = 'admin';
        return { status: 'ok', type, currentAuthority: 'admin' };
      }
      
      access = 'guest';
      
      return {
        code: 401,
        message: '请先登录！',
        data: { status: 'error', type, currentAuthority: 'guest' }
      };
    }
  },

  // 退出登录
  {
    url: '/api/login/outLogin',
    method: 'post',
    response: () => {
      access = '';
      return { data: {}, success: true };
    }
  },

  // 注册
  {
    url: '/api/register',
    method: 'post',
    response: () => ({ status: 'ok', currentAuthority: 'user', success: true })
  },

  // 验证码
  {
    url: '/api/login/captcha',
    method: 'get',
    timeout: 2000,
    response: () => 'captcha-xxx'
  }
] as MockMethod[]