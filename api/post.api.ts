import { PostDTO } from "@/interface/post.interface";
import { axiosInstance } from "@/utils/axiosInstance";

// lấy tất cả bài viết
export const getAllPosts = async () =>
  (await axiosInstance.get("/api/v1/articles/all")).data.data;

// lấy chi tiết 1 bài viết theo id
export const getPostById = async (postId: number) =>
  (await axiosInstance.get(`/api/v1/articles/detail/${postId}`)).data.data;

// lấy top 5 bài viết mới nhất
export const getLastestPosts = async () =>
  (await axiosInstance.get("/api/v1/articles/top/new")).data.data;

// lấy top 5 bài viết nổi bật nhất
export const getHotPosts = async () =>
  (await axiosInstance.get("/api/v1/articles/top/hot")).data.data;

// lấy danh sách bài viết đã lưu của tôi
export const getSavedPosts = async () =>
  (await axiosInstance.get("/api/v1/articles/me/saved")).data.data;

// lưu, bỏ lưu bài viết
export const unSaveOrSavePost = async (postId: number) =>
  (await axiosInstance.post(`/api/v1/articles/${postId}/save`)).data.data;

//lấy danh sách bài viết của bản thân
export const getMyPosts = async () =>
  (await axiosInstance.get("/api/v1/articles/me/all")).data.data;

//tạo bài viết mới
export const createNewPost = async (payload: PostDTO) =>
  (await axiosInstance.post("/api/v1/articles", payload)).data;

// chỉnh sửa bài viết
export const updateMyPost = async (postId: number, payload: PostDTO) =>
  (await axiosInstance.put(`/api/v1/articles/${postId}`, payload)).data;

// xóa bài viết
export const deleteMyPost = async (postId: number) =>
  (await axiosInstance.delete(`/api/v1/articles/${postId}`)).data;
