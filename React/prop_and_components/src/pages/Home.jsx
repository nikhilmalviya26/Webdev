import StudentDetails from "../components/StudentDetails"
const Home = () => {
    return(
        <>
          <div>Props And Components</div>

          <div>This is my Home</div>


          <StudentDetails Name="ka" Age="22"/>
          <StudentDetails Name="cd" Age="24"/>
        </>
      
    )
}

export default Home