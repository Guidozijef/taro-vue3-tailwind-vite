<template>
  <view class="bg">
    <view class="absolute w-full absolute top-[60%] px-[60px] text-center">
      <button
        type="primary"
        open-type="getPhoneNumber"
        @getphonenumber="onGetphonenumber"
      >
        手机号一键登录
      </button>
      <button type="default" @click="toWechatLogin">微信登陆</button>
      <nut-radio-group v-model="radio" class="mt-[100px]">
        <nut-radio :label="true"> 我已阅读并同意用户协议与协议隐私 </nut-radio>
      </nut-radio-group>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { loading } from "../../utils/request";
import UserApi from "../../api/index";
import { getStorageSync, request, navigateTo } from "@tarojs/taro";

const onGetphonenumber = async (e: any) => {
  console.log("e", e);

  // const { encryptedData, iv } = e.detail;
  // const code = await getStorageSync("code");
};
const toWechatLogin = async () => {
  navigateTo({
    url: "/pages/phone-binding/index",
  });
};
/**
 * 同意协议
 */
const radio = ref(false);
</script>

<style lang="scss" scoped>
.bg {
  width: 100%;
  height: 100vh;
  background: url("../../assets/images/login-bg.png") no-repeat;
  background-size: contain;
}
</style>
