import { create } from "zustand";
import { api } from "../api/axios";

export const useAuthStore = create((set) => ({
    user: null,
    accessToken: null,
    refreshToken: null,
    isAuth: false,
    isLoading: false,
    error: null,

    register: async (data) => {
        try {
            set ({ isLoading: true, error: null })

            await api.post("/auth/register", data)
        } catch (error) {
            set({ error: error.response?.data?.message || "Register error"})
        } finally {
            set({ isLoading: false })
        }
    },

    login: async (data) => {
        try {
            set ({ isLoading: true, error: null });
            const response = await api.post("/auth/login", data);
            set({
                user: response.data.user,
                accessToken: response.data.accessToken,
                refreshToken: response.data.refreshToken,
                isAuth: true
            })
            
        } catch (error) {
            set({ error: error.response?.data?.message || "Login error" })
        } finally {
            set({ isLoading: false })
        }
    }
}))
