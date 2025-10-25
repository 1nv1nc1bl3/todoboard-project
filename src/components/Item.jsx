export default function Item({ task, index, setTaskList }) {
    const handleDelete = () => {
        setTaskList((prevTasks) => prevTasks.filter((_, i) => i !== index));
    };

    return (
        <>
            <div className='max-w-md rounded-xl flex flex-col items-center justify-between border text-center text-lg pt-3 pb-4 py-4 md:px-6'>
                <p>{task}</p>
                <button
                    className='bg-orange-500 text-white rounded-lg  py-1 px-2 mt-4 cursor-pointer'
                    onClick={handleDelete}
                >
                    Delete
                </button>
            </div>
        </>
    );
}
