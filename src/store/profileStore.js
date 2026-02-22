import { create } from "zustand"
import { api } from "../api/axios"

export const useProfileStore = create((set) => ({
    user: null,
    isLoading: false,
    error: null,

    getProfile: async () => {
        try {
            set({ isLoading: true, error: null })

            const response = await api.get("/profile")

            set ({user: response.data })
        } catch (error) {
            set ({error: error.message || "Get profile error" })
        } finally {
            set ({ isLoading: false })
        }
    }
}))