import { useState } from 'react';

const Home = () => {

    const [sector, setSector] = useState("");

    return (
        <div style={{ textAlign: 'center', marginTop: '50px'}}>
            <h1 style= {{ lineHeight: '1.2'}}>
                Generation Thailand<br />
                {sector === "user" ? "Home - User Section" : sector === "admin" ? "Home - Admin Section" : "React - Assessment"}
            </h1>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '30px'}}>
                <button onClick={() => setSector("user")}>
                    User Home Section
                </button>

                <button onClick={() => setSector("admin")}>
                    Admin Home Section
                </button>
            </div>

            {sector === "user" && (
                <div style={{ marginTop: '50px', display: 'flex', flexDirection: 'column',alignItems: 'center'}}>

                <table style={{ width: '80%', borderCollapse: 'collapse', backgroundColor: 'white'}}>
                    <thead>
                        <tr style={{ backgroundColor: '#f2f2f2', borderBottom: '2px solid #ddd'}}>
                            <th style= {{ padding: '12px', border: '1px solid #ddd'}}>Name</th>
                            <th style= {{ padding: '12px', border: '1px solid #ddd'}}>Last Name</th>
                            <th style= {{ padding: '12px', border: '1px solid #ddd'}}>Position</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr>
                            <td style={{ padding: '12px', border: '1px solid #ddd', height: '30px'}}></td>
                            <td style={{ padding: '12px', border: '1px solid #ddd' }}></td>
                            <td style={{ padding: '12px', border: '1px solid #ddd' }}></td>
                        </tr>

                        <tr>
                            <td style={{ padding: '12px', border: '1px solid #ddd', height: '30px'}}></td>
                            <td style={{ padding: '12px', border: '1px solid #ddd' }}></td>
                            <td style={{ padding: '12px', border: '1px solid #ddd' }}></td>
                        </tr>

                        <tr>
                            <td style={{ padding: '12px', border: '1px solid #ddd', height: '30px'}}></td>
                            <td style={{ padding: '12px', border: '1px solid #ddd' }}></td>
                            <td style={{ padding: '12px', border: '1px solid #ddd' }}></td>
                        </tr>
                    </tbody>
                </table>

                </div>
            )}

        </div>
    );
};

export default Home;