import React, { useEffect, useState } from 'react';

const TestApiPage: React.FC = () => {
    const [status, setStatus] = useState<string>('Starting...');
    const [data, setData] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const testAPI = async () => {
            try {                setStatus('Calling http://localhost:8000/api/categories...');
                console.log('🧪 TestApiPage: Starting API test...');
                
                const response = await fetch('http://localhost:8000/api/categories');
                console.log('🧪 TestApiPage: Response received:', response);
                
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                }
                
                const result = await response.json();
                console.log('🧪 TestApiPage: Data received:', result);
                
                setData(result);
                setStatus('Success!');
            } catch (err: any) {
                console.error('🧪 TestApiPage: Error:', err);
                setError(err.message);
                setStatus('Failed!');
            }
        };

        testAPI();
    }, []);

    return (
        <div style={{ padding: '20px' }}>
            <h1>API Test Page</h1>
            <p><strong>Status:</strong> {status}</p>
            {error && (
                <div style={{ color: 'red' }}>
                    <p><strong>Error:</strong> {error}</p>
                </div>
            )}
            {data && (
                <div>
                    <p><strong>Data received:</strong></p>
                    <pre style={{ background: '#f0f0f0', padding: '10px', overflow: 'auto' }}>
                        {JSON.stringify(data, null, 2)}
                    </pre>
                </div>
            )}
        </div>
    );
};

export default TestApiPage;
