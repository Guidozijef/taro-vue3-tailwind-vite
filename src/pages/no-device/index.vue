<template>
  <view class="bg">
    <view class="absolute bottom-[6%] left-[60px] right-[60px]">
      <nut-button type="success" size="large" @click="toAdd">
        添加设备
      </nut-button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { loading } from "../../utils/request";
import UserApi from "../../api/index";
import { navigateTo } from "@tarojs/taro";
const toAdd = () => {
  navigateTo({
    url: "/pages/device-list/index",
  });
};
</script>

<style lang="scss" scoped>
.bg {
  width: 100%;
  height: 100vh;
  background: url("../../assets/images/prod-bg.jpg") no-repeat;
  background-size: contain;
  background-color: #000;
}
</style>
