import { useState } from 'react';

export default function Input({ taskList, setTaskList }) {
    const [input, setInput] = useState('');

    const handleAddTask = (e) => {
        e.preventDefault();
        setTaskList([...taskList, input]);
        setInput('');
    };

    return (
        <form className='flex flex-row items-center gap-3'>
            <input
                className='border rounded-lg px-2.5 py-1.5 text-lg cursor-default'
                type='text'
                placeholder='Add a task'
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />
            <button
                className='bg-violet-400 hover:bg-violet-500 text-white py-2 px-3 rounded-lg cursor-pointer font-semibold'
                onClick={handleAddTask}
            >
                Add
            </button>
        </form>
    );
}
