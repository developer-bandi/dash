import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/')({
    component: HomeComponent,
})

function HomeComponent() {
    return (
        <div className="p-2">
            <h3>Welcome Homeㄴㅇ!</h3>
        </div>
    )
}