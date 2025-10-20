import { getAllPostCategories } from "@/api/category.api";
import { useQuery } from "@tanstack/react-query";

export const useCategory = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["categories"],
    queryFn: getAllPostCategories,
  });

  return {
    data,
    isError,
    isLoading,
    error,
  };
};
