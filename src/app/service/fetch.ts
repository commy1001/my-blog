import axios from 'axios';

const requestInstance = axios.create({
  baseURL: '/',
});

//拦截器，在请求发送之前拦截
requestInstance.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

//拦截器，在响应返回之后拦截
requestInstance.interceptors.response.use(
  (response) => {
    if (response.status === 200) {
      return response?.data;
    } else {
      return {
        code: -1,
        msg: '未知错误',
        data: null,
      };
    }
  },
  (error) => Promise.reject(error)
);

export default requestInstance;
