const Owner = () => {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '50px 20px',
            backgroundColor: '#f8f8f8',
            minHeight: '100vh'
        }}>
            <h1 style={{ marginBottom: '20px' }}>35 Thanyaboon Aumpong (แก๊ป) - JSD12</h1>

            <div style={{
                width: '300px',
                height: '300px',
                backgroundColor: '#e0e0e0',
                border: '1px solid #333',
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: '30px'
            }}>
                <div style={{
                    position: 'absolute',
                    width: '100%',
                    height: '1px',
                    backgroundColor: '#333',
                    transform: 'rotate(45deg)'
                }}></div>
                <div style={{
                    position: 'absolute',
                    width: '100%',
                    height: '1px',
                    backgroundColor: '#333',
                    transform: 'rotate(-45deg)'
                }}></div>
                <span style={{
                    position: 'relative',
                    backgroundColor: '#e0e0e0',
                    padding: '0 10px',
                    zIndex: 1
                }}>picture</span>
            </div>

            <div style={{ maxWidth: '600px', textAlign: 'center' }}>
                <h3 style={{ marginBottom: '10px' }}>Short Biography:</h3>
                <p>
                    ตอนนี้ผมกำลังเรียนรู้ด้าน Web Development และ UX/UI Designer
                    เป้าหมายของผมคืออยากรับจบเว็บไซต์ได้ด้วยตัวคนเดียวครับ!
                </p>
            </div>
        </div>
    );
};

export default Owner;