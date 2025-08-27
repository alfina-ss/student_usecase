import './App.css'
import Header from './components/Header'
import Student from './components/Student'

function App() {
  const students = [
    { name: 'Roy', grade: 'A' },
    { name: 'Anna', grade: 'A' },
    { name: 'Sam', grade: 'B' }
  ];
  return (
    <>
      <Header />
      {students.map((s, i) => (
        <Student key={i} student={s} />
      ))}
    </>
  )
}

export default App


