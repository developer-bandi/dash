import Footer from './sections/Footer'
import Main from './sections/Main'

const Page = () => {
  return (
    <main>
      <section className="flex flex-col gap-5">
        <Main />
        <Footer />
      </section>
    </main>
  )
}

export default Page
