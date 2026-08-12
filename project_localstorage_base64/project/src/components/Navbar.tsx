import { useState, useEffect } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import { Link as ScrollLink } from 'react-scroll';
import { Building2, Menu, X } from 'lucide-react';
import logo from '../assets/logo2.png';
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: 'home' },
    { name: 'About', path: 'about' },
    { name: 'Services', path: 'services' },
    { name: 'Projects', path: 'projects' },
    { name: 'Flats', path: 'flats' },
    { name: 'Contact', path: 'contact' },
  ];

  const NavLink = ({ to, children, isMobile }: { to: string, children: React.ReactNode, isMobile?: boolean }) => {
    if (isHomePage && to.charAt(0) !== '/') {
      return (
        <ScrollLink
          to={to}
          smooth={true}
          duration={500}
          spy={true}
          offset={-80}
          activeClass="text-blue-600 border-b-2 border-blue-600"
          className={`cursor-pointer px-3 py-2 text-sm font-medium transition-colors duration-200 text-gray-700 hover:text-blue-600 ${isMobile ? 'w-full block' : ''}`}
          onClick={() => isMobile && setIsOpen(false)}
        >
          {children}
        </ScrollLink>
      );
    }
    return (
      <RouterLink
        to={to.charAt(0) === '/' ? to : `/#${to}`}
        className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
          location.pathname === to
            ? 'text-blue-600 border-b-2 border-blue-600'
            : 'text-gray-700 hover:text-blue-600'
        } ${isMobile ? 'w-full block' : ''}`}
        onClick={() => isMobile && setIsOpen(false)}
      >
        {children}
      </RouterLink>
    );
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/90'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
         <RouterLink to="/" className="flex items-center gap-3">
  <img
    src={logo}
    alt="BuildMaster Logo"
    className="h-14 w-14 object-contain"
  />

  <div className="flex flex-col items-center leading-none">
    <span className="text-xl font-serif font-bold tracking-[0.08em] text-gray-800">
      ASHWATH
    </span>

    <span className="mt-1 text-[9px] font-medium tracking-[0.35em] text-[#B8862B]">
      REALTORS
    </span>
  </div>
</RouterLink>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <NavLink key={item.name} to={item.path}>
                {item.name}
              </NavLink>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <NavLink key={item.name} to={item.path} isMobile={true}>
                  {item.name}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
