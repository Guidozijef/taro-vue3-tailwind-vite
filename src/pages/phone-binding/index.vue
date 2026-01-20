<template>
  <view class="phone-binding-page">
    <!-- 头部说明 -->
    <view class="header-section">
      <view class="title">绑定手机号</view>
      <view class="subtitle">为了账户安全，请绑定您的手机号码</view>
    </view>

    <!-- 表单区域 -->
    <nut-form ref="formRef" :model-value="formData" :rules="rules">
      <view class="form-section">
        <!-- 手机号输入 -->
        <view class="form-item">
          <nut-form-item prop="phoneNumber">
            <nut-input
              v-model="formData.phoneNumber"
              type="number"
              placeholder="请输入手机号码"
              maxlength="11"
            >
              <template #left>
                <text class="input-label">手机号</text>
              </template>
            </nut-input>
          </nut-form-item>
        </view>
        <!-- 验证码输入 -->
        <view class="form-item">
          <nut-form-item prop="verifyCode">
            <nut-input
              v-model="formData.verifyCode"
              type="number"
              placeholder="请输入验证码"
              maxlength="6"
            >
              <template #left>
                <text class="input-label">验证码</text>
              </template>
              <template #right>
                <nut-button
                  type="primary"
                  size="small"
                  :disabled="!canSendCode || countdown > 0"
                  @click="sendVerifyCode"
                >
                  {{ countdown > 0 ? `${countdown}s` : "发送验证码" }}
                </nut-button>
              </template>
            </nut-input>
          </nut-form-item>
        </view>
      </view>

      <!-- 绑定按钮 -->
      <view class="button-section">
        <nut-button
          type="primary"
          size="large"
          block
          :loading="loading"
          @click="bindPhone"
        >
          {{ loading ? "绑定中..." : "确认绑定" }}
        </nut-button>
      </view>
    </nut-form>

    <!-- 提示信息 -->
    <view class="text-[24px] text-[#999999] text-center mt-[20px]">
      <text>绑定手机号后，您可以使用手机号登录账户</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from "vue";
import Taro from "@tarojs/taro";
import UserApi from "../../api/index";
import { showToast } from "@tarojs/taro";
// 表单引用
const formRef = ref();

// 表单数据
const formData = ref({
  phoneNumber: "",
  verifyCode: "",
});

// 表单校验规则
const rules = {
  phoneNumber: [
    { required: true, message: "请输入手机号码" },
    {
      regex: /^1[3-9]\d{9}$/,
      message: "请输入正确的手机号码",
    },
  ],
  verifyCode: [
    { required: true, message: "请输入验证码" },
    {
      regex: /^\d{6}$/,
      message: "请输入6位数字验证码",
    },
  ],
};

// 响应式数据
const countdown = ref(0);
const loading = ref(false);

// 计算属性
const canSendCode = computed(() => {
  return /^1[3-9]\d{9}$/.test(formData.value.phoneNumber);
});

// 发送验证码
const sendVerifyCode = async () => {
  // 先验证手机号字段

  formRef.value?.validate(["phoneNumber"]).then(async ({ valid, errors }) => {
    if (valid) {
      try {
        // 调用发送验证码的API
        await UserApi.sendVerifyCode({ phone: formData.value.phoneNumber });

        showToast({
          title: "验证码已发送",
          icon: "success",
        });

        // 开始倒计时
        countdown.value = 60;
        const timer = setInterval(() => {
          countdown.value--;
          if (countdown.value <= 0) {
            clearInterval(timer);
          }
        }, 1000);
      } catch (error) {
        console.error("发送验证码失败:", error);
      }
    }
  });
};

// 绑定手机号
const bindPhone = () => {
  formRef.value?.validate().then(async ({ valid, errors }) => {
    if (valid) {
      try {
        loading.value = true;
        // 调用绑定手机号的API
        const res = await UserApi.bindPhone({
          phone: formData.value.phoneNumber,
          code: formData.value.verifyCode,
        });
        /**
         *
         */
        showToast({
          title: "绑定成功",
          icon: "success",
        });

        // 绑定成功后跳转
        setTimeout(() => {
          // 跳转到下个页面
        }, 1500);
      } catch (error) {
        console.error("绑定手机号失败:", error);
      } finally {
        loading.value = false;
      }
    } else {
      console.warn("error:", errors);
    }
  });
};
</script>

<style lang="scss" scoped>
.phone-binding-page {
  min-height: 100vh;
  background-color: #f7f8fa;
  padding: 0 32px;
}

.header-section {
  padding: 60px 0 40px;
  text-align: center;

  .title {
    font-size: 48px;
    font-weight: 600;
    color: #323233;
    margin-bottom: 16px;
  }

  .subtitle {
    font-size: 28px;
    color: #969799;
    line-height: 1.5;
  }
}

.form-section {
  margin-bottom: 32px;

  .form-item {
    padding: 0 40px;

    .input-label {
      width: 120px;
    }
  }
}

.button-section {
  padding: 20px 40px 40px;
}

:deep(.nut-input) {
  height: 100px;
  line-height: 100px;
}
</style>
