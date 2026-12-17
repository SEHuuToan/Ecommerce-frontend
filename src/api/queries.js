import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { axiosGet, axiosGetBlog } from '../utils/axiosUtils';

export const useAllProducts = () =>
  useQuery({ queryKey: ['products', 'all'], queryFn: () => axiosGet('all-product') });

export const useLatestProducts = () =>
  useQuery({ queryKey: ['products', 'latest'], queryFn: () => axiosGet('latest-product') });

export const useProduct = (id) =>
  useQuery({ queryKey: ['product', id], queryFn: () => axiosGet(id), enabled: !!id });

export const useSearchProducts = (term) =>
  useQuery({
    queryKey: ['search', term],
    queryFn: () => axiosGet(`search/${encodeURIComponent(term)}`),
    enabled: term.trim().length > 0,
    placeholderData: keepPreviousData,
  });

export const useBlogs = () =>
  useQuery({ queryKey: ['blogs'], queryFn: () => axiosGetBlog('all-blog') });

export const useBlog = (id) =>
  useQuery({ queryKey: ['blog', id], queryFn: () => axiosGetBlog(`blog/${id}`), enabled: !!id });
