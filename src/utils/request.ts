import request from 'umi-request';

request.extendOptions({
  timeout: 1000,
  errorConfig: {},
  middlewares: [],
  requestInterceptors: [],
  responseInterceptors: [],
  errorHandler:()=>{},
  credentials: "include"
})

// 请求拦截器：添加 Token 到请求头
request.interceptors.request.use((url, options) => {
  const headers = options.headers || {};
  return { url, options: { ...options, headers } };
});

export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// export function useRequest(service:() => Promise<any>) {
//   const res = {
//     loading: true,
//     data: {},
//     error: {}
//   }

//   service().then((value) =>{
//     res.data = value
//     console.log('useRequestSuccess', res.data)
//   }).catch((err)=>{
//     res.error = err
//   }).finally(()=>{
//     res.loading = false;
//   })
//   return res
// }

export default request;