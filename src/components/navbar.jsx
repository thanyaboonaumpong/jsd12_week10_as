import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{ display: 'flex', justifyContent: 'flex-end', padding: '20px', gap: '20px', borderBottom: '1px solid black' }}>
    <Link to="/">Home</Link>
    <Link to="/owner">Owner</Link>
    </nav>
  );
};

export default Navbar;