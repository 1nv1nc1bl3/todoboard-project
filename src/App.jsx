import Board from './components/Board';
import Input from './components/Input';
import { useState } from 'react';

export default function App() {
    const [taskList, setTaskList] = useState([]);
    // console.log(taskList);
    return (
        <div className='px-12'>
            <div className=' flex flex-col items-center justify-center py-8 gap-4'>
                <h1 className='text-2xl font-semibold pb-2'>To Do Board</h1>
                <Input taskList={taskList} setTaskList={setTaskList} />
            </div>
            <div className='flex flex-col gap-4 sm:grid sm:grid-cols-3 px-4 sm:px-8 md:px-10 lg:px-12'>
                <Board taskList={taskList} setTaskList={setTaskList} />
            </div>
        </div>
    );
}
