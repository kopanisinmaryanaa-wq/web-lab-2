import StatusBar from './components/StatusBar'
import Header from './components/Header'
import About from './components/About'
import Education from './components/Education'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Contacts from './components/Contacts'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-slate-700">
        <StatusBar text="Статус: Шукаю нові проєкти та можливості" />

        <div className="p-8 sm:p-10 space-y-8">
          <Header
            name="Копанишин Мар'яна Романівна"
            position="Студентка спеціальності «Кібербезпека»"
          />

          <main className="space-y-8">
            <About />
            <Education />
            <Experience />
            <Skills />
            <Contacts
              email="kopanisinmaryanaa@gmail.com"
              github="https://github.com/kopanisinmaryanaa-wq"
              city="Львів, Україна"
            />
          </main>

          <Footer />
        </div>
      </div>
    </div>
  )
}
