import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

// Fetch doctors from API with optional filters
const fetchDoctors = async({ queryKey }) => {
    const [_key, { search = '', category = '', page = 1, pageSize = 10 }] = queryKey;

    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (category) params.append('category', category);
    params.append('page', page);
    params.append('page_size', pageSize);

    const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/doctor/?${params.toString()}`);
    return res.data; // assuming backend returns paginated data
};

// Custom hook
export const useDoctors = ({ search = '', category = '', page = 1, pageSize = 10 }) => {
    return useQuery({
        queryKey: ['doctors', { search, category, page, pageSize }],
        queryFn: fetchDoctors,
        staleTime: 1000 * 60 * 5, // cache for 5 minutes
        keepPreviousData: true, // helps with smooth pagination
        retry: 1,
    });
};