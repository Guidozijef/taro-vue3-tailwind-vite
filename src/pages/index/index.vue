<template>
  <view class="flex flex-col h-[100dvh]">
    <view
      class="flex items-center justify-between px-[24px] py-[24px] header shadow1"
    >
      <view>
        <i class="iconfont icon-caidan" @click="showMenu = true"></i>
      </view>
      <view>title</view>
      <view>
        <i class="iconfont icon-xinduihua"></i>
      </view>
    </view>
    <nut-popup
      v-model:visible="showMenu"
      position="left"
      :style="{ width: '66%', height: '100%' }"
    >
      <view>new</view>
      <view>
        <nut-collapse>
          <nut-collapse-item name="name1" title="Title 1">
            <view>adaada</view>
            <view>adaada</view>
            <view>adaada</view>
          </nut-collapse-item>
          <nut-collapse-item name="name1" title="Title 1">
            Content 1
          </nut-collapse-item>
          <nut-collapse-item name="name2" title="Title 2" value="Description">
            Content 2
          </nut-collapse-item>
          <nut-collapse-item name="name3">
            <template #title> Title 3 </template>
            <template #value> Description </template>
            Content 3
          </nut-collapse-item>
        </nut-collapse>
      </view>
    </nut-popup>
  </view>
</template>

<script setup>
import { ref } from "vue";
import Taro from "@tarojs/taro";
// 方式1：按需导入
import { showToast, getWindowInfo } from "@tarojs/taro";
import { IconFont } from "@nutui/icons-vue-taro";
const windowInfo = getWindowInfo();
console.log("windowInfo", windowInfo);
const showMenu = ref(false);
</script>
<style lang="scss" scoped>
.header {
  .iconfont {
    font-size: 48px;
  }
}
</style>
