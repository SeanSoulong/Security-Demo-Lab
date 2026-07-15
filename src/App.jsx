import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import BrokenAccessControl from './pages/BrokenAccessControl';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950">
      <Header />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
            <BrokenAccessControl />
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}
