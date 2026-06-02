import { Hero, About, Experience, Contact, Footer } from "./sections";
import Nav from './components/Nav'

const App = () => (
  <main className="relative">
    <Nav />
    <section className="xl:padding-l wide:padding-r padding-b"><Hero /></section>
    <section className="padding bg-[#f7f9fb]"><About /></section>
    <section className="padding"><Experience /></section>
    <section className="padding bg-[#f7f9fb]"><Contact /></section>
    <section className="bg-black padding-x padding-t pb-8"><Footer /></section>
  </main>
  
);

export default App;