const Home = () => {
    return (
        <div style={{ textAlign: 'center', marginTop: '50px'}}>
            <h1 style= {{ lineHeight: '1.2'}}>
                Generation Thailand<br />React - Assessment</h1>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '30px'}}>
                <button>User Home Section</button>
                <button>Admin Home Section</button>
            </div>
        </div>
    );
};

export default Home;