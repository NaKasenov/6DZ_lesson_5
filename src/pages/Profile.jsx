import { useProfileStore } from "../store/profileStore"


export default function Profile() {

    const { user, isLoading, error } = useProfileStore()

    return (
        <div>

        </div>
    )
}