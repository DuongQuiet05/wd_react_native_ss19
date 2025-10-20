import { axiosInstance } from "@/utils/axiosInstance";

// lấy tất cả danh mục bài viết
export const getAllPostCategories = async () =>
  (await axiosInstance.get("/api/v1/article-categories/all")).data.data;
