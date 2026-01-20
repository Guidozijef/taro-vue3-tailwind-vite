export const phoneValidator = (phone: string) => {
  const reg = /^1[3-9]\d{9}$/;
  if (reg.test(phone)) {
    return Promise.resolve();
  } else {
    return Promise.reject("请输入正确的手机号码");
  }
};
