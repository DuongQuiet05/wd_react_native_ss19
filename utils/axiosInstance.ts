import { API_REFRESH_TOKEN_URL, BASE_URL } from "@/constants/constants";
import axios from "axios";
import { Alert } from "react-native";
import {
  getAccessToken,
  getRefreshToken,
  saveTokens,
} from "./tokens-async-storage";

//TODO: đây là bản có tích hợp lưu async-storage

export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Gửi các request kèm theo lên API (thông qua interceptor)
axiosInstance.interceptors.request.use(
  async (config) => {
    const accessToken = await getAccessToken();
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
      console.log("🔹 Gửi request có token");
    } else {
      console.log("⚠️ Không có accessToken");
      Alert.alert("Thông báo", "Không có accessToken, cần đăng nhập lại!");
    }
    return config;
  },
  (error) => Promise.reject(error)
);
// Lấy các phản hồi từ phía server một cách tự động
axiosInstance.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;

    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      const refresh = await getRefreshToken();

      if (refresh) {
        try {
          console.log("♻️ Đang gọi API refresh token...");
          const res = await axios.post(API_REFRESH_TOKEN_URL, {
            refreshToken: refresh,
          });

          const newAccess = res.data.data.accessToken;
          if (newAccess) {
            await saveTokens(newAccess, refresh);
            axiosInstance.defaults.headers.Authorization = `Bearer ${newAccess}`;
            original.headers.Authorization = `Bearer ${newAccess}`;

            console.log("✅ Refresh token thành công!");
            Alert.alert(
              "Đăng nhập tự động thành công 🎉",
              "Token mới đã được cập nhật!"
            );
            return axiosInstance(original);
          } else {
            Alert.alert(
              "Lỗi",
              "Refresh token trả về nhưng không có accessToken mới!"
            );
          }
        } catch (e: any) {
          console.log("❌ Refresh token thất bại:", e?.message);
          Alert.alert("Phiên đăng nhập hết hạn", "Vui lòng đăng nhập lại!");
        }
      } else {
        console.log("⚠️ Không tìm thấy refresh token để gọi refresh!");
        Alert.alert("Thiếu refreshToken", "Không thể tự đăng nhập lại!");
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
