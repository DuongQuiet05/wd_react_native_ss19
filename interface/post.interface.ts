export type FeaturedPost = {
  id: string;
  title: string;
  author: string;
  image: string;
};

export type LatestPost = {
  id: string;
  title: string;
  author: string;
  authorAvatar: string;
  image: string;
  date: string;
};

// dùng chung cho sửa và thêm
export interface PostDTO {
  title: string;
  content: string;
  image: string;
  categoryId: number;
}
