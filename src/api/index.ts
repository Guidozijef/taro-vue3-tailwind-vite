import request from "../utils/request";
// 用户相关API
export default {
  // 登录
  login: (data: { username: string; password: string }) => {
    return request.post("/user/login", data);
  },

  // 获取用户信息
  getUserInfo: () => request.get("/api_mani/user/profile"),

  // 发送手机验证码
  sendVerifyCode: (data: { phone: string }) => {
    return request.post("/user/send-verify-code", data);
  },
};
