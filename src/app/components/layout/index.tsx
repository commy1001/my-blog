import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';

const Home = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
};
export default Home;
