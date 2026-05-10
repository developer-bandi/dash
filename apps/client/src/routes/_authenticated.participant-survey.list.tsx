import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/participant-survey/list')({
    component: HomeComponent,
})

function HomeComponent() {
    return (
        <div className="p-2">
            <h3></h3>
        </div>
    )
}