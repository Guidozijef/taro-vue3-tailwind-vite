<template>
  <view class="p-[32px]">
    <h2>连接家庭 Wi-Fi</h2>
    <view class="text-[#666] mt-[20px] text-[32px]">
      请勿将软件切换至后台
    </view>
    <view class="mt-[60px] text-center">
      <view>
        <img
          src="../../assets/images/empty-white.gif"
          class="w-full"
        /></img>
      </view>
      <view class="">
        <view class="flex items-center justify-center mb-[20px]">
          <IconFont name="Check" class="mr-[10px]"></IconFont>
          <view>
            设备连接路由器

          </view>
        </view>
        <view class="flex items-center justify-center">
          <IconFont name="loading1" class="mr-[10px]"></IconFont>
          <view>
            设备连接网络

          </view>
        </view>
      </view>
    </view>
    <view class="absolute bottom-[6%] left-[60px] right-[60px]">
      <nut-button type="success" size="large" @click="toNext">下一步</nut-button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from "vue";
import UserApi from "../../api/index";
import { navigateTo, redirectTo } from "@tarojs/taro";
import { IconFont } from '@nutui/icons-vue-taro'

const toNext = () => {
  navigateTo({
    url: "/pages/connected/index",
  });
}
</script>

<style lang="scss" scoped></style>
