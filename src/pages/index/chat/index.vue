<template>
  <view class="">
    聊天页面
    <nut-button type="primary" @click="onClick">去about</nut-button>
  </view>
</template>

<script setup>
import { ref } from "vue";
import { navigateTo } from "@tarojs/taro";

const show = ref(false);
const onClick = () => {
  navigateTo({
    url: "../about/index",
  });
};
</script>
