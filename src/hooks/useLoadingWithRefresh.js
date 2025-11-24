import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {setAuth} from '@/store/authSlice.js'

export function useLoadingWithRefresh() {
    const [loading, setLoading] = useState(true);
    const dispatch = useDispatch();
    useEffect(() => {
        (async () => {
            try {
                const { data } = await axios.get(
                    `${import.meta.env.VITE_API_URL}/user/refresh`,
                    {
                        withCredentials: true,
                    }
                );
                console.log(data);
                dispatch(setAuth(data))
                setLoading(false);
            } catch (error) {
                console.log(error);
                setLoading(false);
            }
        })();
    }, []);

    return {loading}
}
