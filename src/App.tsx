import Message from "./components/Message"
function App() {

  return (
    <>
      <Message firstname="Mahan" lastname="Samuel" /> 
      <Message firstname="Mahan" lastname="Samuel" email="sam@gmail.com" phone={123455}/> 
    </>
  )
}

export default App
