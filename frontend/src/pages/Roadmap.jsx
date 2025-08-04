import { useState } from 'react';

const Roadmap = () => {
  const [skill, setSkill] = useState('Data Structures and Algorithms');
  const [level, setLevel] = useState('Beginner');
  const [hours, setHours] = useState('');
  const [deadline, setDeadline] = useState('');
  const [messages, setMessages] = useState([]);

  const handleGenerate = () => {
    setSkill('');
    setLevel('');
    setHours('');
    setDeadline('');
  };

  return (
    <div className="flex flex-col md:flex-row justify-center items-center min-h-screen p-6 gap-10">
      <div className="border p-6 rounded-lg w-full md:w-1/2 shadow-md bg-white">
        <h2 className="text-2xl font-semibold mb-4">Generate Your Learning Roadmap</h2>
        <div className="flex flex-col gap-4">
          <select value={skill} onChange={(e) => setSkill(e.target.value)} className="p-2 border rounded">
            <option>Data Structures and Algorithms</option>
            <option>Web Development</option>
            <option>Machine Learning</option>
          </select>
          <select value={level} onChange={(e) => setLevel(e.target.value)} className="p-2 border rounded">
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
          <input type="number" placeholder="Hours per week" value={hours} onChange={(e) => setHours(e.target.value)} className="p-2 border rounded" />
          <input type="date" placeholder="Completion deadline" value={deadline} onChange={(e) => setDeadline(e.target.value)} className="p-2 border rounded" />
          <button onClick={handleGenerate} className="bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700">
            Generate Roadmap
          </button>
        </div>
      </div>

      <div className="border p-6 rounded-lg w-full md:w-1/2 shadow-md bg-white">
        <h2 className="text-2xl font-semibold mb-4">Community Chat</h2>
        <div className="h-64 border rounded p-4 overflow-y-auto bg-gray-50">
          {messages.length === 0 ? <p className="text-gray-500 text-sm italic">No messages yet...</p> : messages.map((msg, idx) => (
            <p key={idx}>{msg}</p>
          ))}
        </div>
        <div className="flex mt-4 gap-2">
          <input type="text" className="flex-1 border p-2 rounded" placeholder="Type a message..." disabled />
          <button className="bg-gray-300 text-white px-4 py-2 rounded cursor-not-allowed">→</button>
        </div>
      </div>
    </div>
  );
};

export default Roadmap;