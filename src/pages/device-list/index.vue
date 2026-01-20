<template>
  <view class="p-[32px]">
    <h2>蓝牙配对</h2>
    <view v-if="!(list && list.length)">
      <view class="text-[#666] mt-[20px] text-[32px]">正在搜索附近设备...</view>
      <view>
        <view class="recording-animation">
          <view class="recording-wave flex items-center justify-center"
            >icon</view
          >
          <view class="recording-wave"></view>
        </view>
      </view>
    </view>
    <view v-else>
      <view
        v-for="item in list"
        :key="item"
        class="mt-[32px] shadow1 px-[32px] py-[24px] rounded-[16px]"
        @click="handleClick(item)"
      >
        <view class="flex justify-between items-center">
          <view>{{ item.name }}</view>
          <view class="text-[#666]">
            <IconFont name="uploader"></IconFont>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { loading } from "../../utils/request";
import UserApi from "../../api/index";
import { navigateTo } from "@tarojs/taro";
import { IconFont } from "@nutui/icons-vue-taro";
const list = ref([] as any[]);
const getList = () => {
  list.value = [
    { name: "测试123142" },
    { name: "测试123142" },
    { name: "测试123142" },
    { name: "测试123142" },
    { name: "测试123142" },
    { name: "测试123142" },
    { name: "测试123142" },
    { name: "测试123142" },
    { name: "测试123142" },
    { name: "测试123142" },
    { name: "测试123142" },
    { name: "测试123142" },
  ];
};
setTimeout(() => {
  getList();
}, 3000);
const handleClick = async (item: any) => {
  navigateTo({
    url: "/pages/connecting/index",
  });
};
</script>

<style lang="scss" scoped>
.recording-animation {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 500px;
}
.recording-wave {
  position: absolute;
  width: 360px;
  height: 360px;
  border-radius: 50%;
}
.recording-wave:nth-child(1) {
  border: 2px solid #999;
  box-shadow: 2px 2px 8px rgba(0, 0, 0, 0.2);
  background-color: #fff;
}

.recording-wave:nth-child(2) {
  animation: recording-wave-animation 2.5s infinite;
  border: 2px solid #999;
}

// .recording-wave:nth-child(3) {
//   animation-delay: 2s;
// }

@keyframes recording-wave-animation {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  100% {
    transform: scale(2.5);
    opacity: 0;
  }
}
</style>
