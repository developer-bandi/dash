import { Link } from "@tanstack/react-router"

const Page = () => {
    return (
        <div className='p-8'>
            <div className='flex justify-between'>
                <h2>내 설문 목록</h2>
                <Link to='/my-survey/create'>설문 만들기</Link>
            </div>
        </div>
    )
}

export default Page