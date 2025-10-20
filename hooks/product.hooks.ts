import { getAllPosts, getHotPosts, getLastestPosts } from "@/api/post.api";
import { useQueries, useQuery, useQueryClient } from "@tanstack/react-query";

export const usePosts = () => {
  const queryClient = useQueryClient();

  const {
    data: lastestPosts,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["lastestPosts"],
    queryFn: getLastestPosts,
  });

  const results = useQueries({
    queries: [
      // lấy tất
      {
        queryKey: ["posts", "all"],
        queryFn: getAllPosts,
        staleTime: 60 * 1000 * 3,
      },
      // lấy nổi bật
      {
        queryKey: ["posts", "new"],
        queryFn: getLastestPosts,
        staleTime: 60 * 1000 * 3,
      },
      // lấy mới nhất
      {
        queryKey: ["posts", "hot"],
        queryFn: getHotPosts,
        staleTime: 60 * 1000,
      },
    ] as const,
  });

  const [allQ, newQ, hotQ] = results;
};
