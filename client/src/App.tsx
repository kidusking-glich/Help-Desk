import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [healthMessage, setHealthMessage] = useState<string>('Checking backend status...');

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await axios.get('http://localhost:3001/health');
        setHealthMessage(`Backend is online: ${response.data.message}`);
      } catch (error) {
        setHealthMessage('Backend is offline. Please check the server.');
      }
    };

    checkHealth();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold mb-4 text-blue-400">AI Support Ticket System</h1>
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700 max-w-md w-full text-center">
        <p className="text-lg text-gray-300 mb-2">System Status</p>
        <div className={`p-3 rounded font-medium ${healthMessage.includes('online') ? 'bg-green-900/50 text-green-400 border border-green-800' : 'bg-red-900/50 text-red-400 border border-red-800'}`}>
          {healthMessage}
        </div>
      </div>
    </div>
  );
}

export default App;
