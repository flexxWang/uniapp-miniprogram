import { useUserStore } from '@/stores/user'

interface PhoneEvent {
  detail: {
    errMsg: string;
    code?: string;
  };
}
export function useWechatLogin() {
  const userStore = useUserStore()

  const login = async (e: PhoneEvent) => {
    if (!e || !e.detail || e.detail.errMsg !== "getPhoneNumber:ok") {
    uni.showToast({ title: "授权已取消", icon: "none" });
    return;
  }
  const phoneCode = e.detail.code;
    try {
      const loginRes = await new Promise<UniApp.LoginRes>((resolve, reject) => {
        uni.login({
          provider: "weixin",
          success: resolve,
          fail: reject,
        });
      });
      const loginCode = loginRes.code;
      const resp = await new Promise<UniApp.RequestSuccessCallbackResult | any>((resolve) => {
      uni.request({
        url: "https://example.com/api/wechat/phone-login",
        method: "POST",
        data: { loginCode, phoneCode },
        timeout: 5000,
        success: resolve,
        fail: resolve,
      });
    });
    if (resp && resp.statusCode === 200 && resp.data) {
      const { token, phoneNumber: pn } = resp.data;
      if (token) uni.setStorageSync("authToken", token);
      if (pn) uni.setStorageSync("phoneNumber", pn);
      // isLoggedIn.value = true;
      // phoneNumber.value = pn || "";
      uni.showToast({ title: "登录成功", icon: "success" });
    } else {
      uni.setStorageSync("authToken", `demo_${Date.now()}`);
      uni.setStorageSync("phoneNumber", "");
      // isLoggedIn.value = true;
      // phoneNumber.value = "";
      uni.showToast({ title: "登录成功(演示)", icon: "success" });
    }
    } catch (err) { console.error(err) }
  }

  return { login }
}
