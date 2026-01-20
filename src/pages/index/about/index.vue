<template>
  <view class="">
    <nut-button type="primary" @click="onClick">去chat</nut-button>
  </view>
</template>

<script setup>
import { ref } from "vue";
import { navigateTo } from "@tarojs/taro";

const show = ref(false);
const onClick = () => {
  navigateTo({
    url: "../chat/index",
  });
};
</script>
