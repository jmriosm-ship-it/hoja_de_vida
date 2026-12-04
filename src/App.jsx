import './App.css'
import Header from './components/Header'
import About from './components/About'
import Lista from './components/Lista'
import Habilidades from './components/Habilidades'
import Contacto from './components/Contacto'

const educacion =[
  {
    titulo : "Ingenieria en sistemas",
    lugar: "UFPSO ocaña",
    fecha: '2024 - actualidad',
    descripcion : "actualmente cursando el tercer semestre ",
  }
]

const proyectos =[
  {
    titulo: "Hoja de vida",
    lugar: "Poyecto personal",
    fecha: "2026",
    descripcion: "Pagina web hecha con react de mi hoja de vida",
  },
  {
    titulo : "Software Louryx (sistema pos o sas)",
    lugar: "sistema sas o pos en convencion",
    fecha: "2026",
    descripcion: "Sistema de caja de cobro para local de perfumes y historial de facturas y inventario ",
    link: ""
  },
  {
    titulo: "Software Zona orignals (sistema pos o sas)",
    lugar: "sistema sas o pos ocaña",
    fecha: "2026",
    descripcion: "Sistema de caja cobro para local de celulares y complementos para celulares moviles y historias de facturas",
    link: "https://github.com/jmriosm-ship-it/poss-zona-origin.git"
  },
  {
    titulo: "Software Leonfit (sistema pos o sas)",
    lugar: "sistema sas o pos en convencion",
    fecha: "2026",
    descripcion: "Sistema de caja cobro para local de suplementos deportivos y complementos para gym y historias de facturas",
    link:""
  },
  {
    titulo: "Software Desechables (Sistema pos o sas)",
    lugar: "sistema sas o pos en convencion",
    fecha: "2026",
    descripcion: "sistema de caja de cobro para local de suplementos deportivos y complementos para gym y historias de facturas",
    link: ""
  },
  {
    titulo: "pagina web louryx",
    lugar: "convencion",
    fecha: "2026",
    descripcion: "pagina web para local y facilitar el catalogo y la compro online",
    link_web: "",
    link_repo: ""
  },
  {
    titulo:"pagina web quality shop",
    lugar:"ocaña",
    fecha:"2026",
    descripcion:"pagina web para facilitar la compra de ropa online y catalogo",
    link_web:"",
    link_repo:"",
  },
  {
    titulo:"pagina web zona originals",
    lugar:"ocaña",
    fecha:"2026",
    descripcion:"pagina web para facilitar la compra de celulares y consultar precios, garantias, creditos",
    link_web:"",
    link_repo:"",
  },
  {
    titulo:"pagina web leonfit",
    lugar:"convencion",
    fecha:"2026",
    descripcion:"pagina web para suplementos deportivos y facilitar la compra online y compras en otro departamentos",
    link_web:"",
    link_repo:"",
  },
  {
    titulo:"pagina web lattafa",
    lugar:"ocaña",
    fecha:"2026",
    descripcion:"pagina web para perfumes y relojes originales",
    link_web:"en desarrollo",
    link_repo:"en desarrollo",
  }
]

const habilidades =["HTML", "CSS", "JavaScript", "react", "Java", "Java FX", "Spring boot", "MySQL", "Git", "Maven", "PHP"]

function App (){
  return (
    <main>
    <Header/>
    <About/>
    <Lista titulo="Educacion" items={educacion}/>
    <Lista titulo="Proyectos" items={proyectos}/>
    <Habilidades Lista ={habilidades} />
    <Contacto 
    correo="jesusmanuelriosmejia62@gmail.com"
    github="en proceso"
    linkedin="Ninguno"
    />
    </main>
  )
}

export default App