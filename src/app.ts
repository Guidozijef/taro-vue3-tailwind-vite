import { createApp } from "vue";
import { createPinia } from "pinia";
import "./assets/iconfont/iconfont.scss";
import "./app.scss";
const App = createApp({
  onShow(options) {},
  // 入口组件不需要实现 render 方法，即使实现了也会被 taro 所覆盖
});
// Vue 3 全局错误处理器
App.config.errorHandler = (err, instance, info) => {
  console.error("🚨 Vue 错误被捕获:", err);
  console.log("📋 错误相关信息:", info);
  console.log("🖥️ Vue 实例:", instance);

  // 这里可以添加错误上报逻辑
  // reportErrorToServer(err, info)
};

App.use(createPinia());
export default App;
