<template>
  <view class="p-[32px]">
    <h2>给设备命名</h2>
    <view class="mt-[60px] text-center">
      <view>
        <img
          src="../../assets/images/empty-white.gif"
          class="w-full"
        /></img>
      </view>
      <view class="">
        <nut-input v-model="name" placeholder="设备名称（最多16位）" />
      </view>
    </view>
    <view class="absolute bottom-[6%] left-[60px] right-[60px]">
      <nut-button type="success" size="large" @click="toNext">完成</nut-button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from "vue";
import UserApi from "../../api/index";
import { navigateTo, redirectTo, reLaunch } from "@tarojs/taro";
import { IconFont } from '@nutui/icons-vue-taro'

const name = ref('')
const toNext = () => {
  reLaunch({
    url: "/pages/index/index",
  });
}
</script>

<style lang="scss" scoped></style>
