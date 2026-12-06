import './App.css'
import UserDetails from './UserDetails'

function App() {
  let sectionClass= "center"
  let name = "GLA"
  return (
    <>
    <section id={sectionClass}>
      <UserDetails details={{
        name: "GLA",
        city: "MAthura",
        img: "https://picsum.photos/200",
        imgAlt: "PIcsum Image"
      }} />
    </section>
    </>
  )

}
export default App