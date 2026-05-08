const Navbar = () => {
  return (
    <nav style={{ display: 'flex', justifyContent: 'flex-end', padding: '20px', gap: '20px', borderBottom: '1px solid black' }}>
    <a href="/">Home</a>
    <a href="/owner">Owner</a>
    </nav>
  );
};

export default Navbar;