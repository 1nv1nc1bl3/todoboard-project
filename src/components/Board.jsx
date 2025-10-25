import Item from './Item';

export default function Board({ taskList, setTaskList }) {
    return (
        <>
            {taskList.map((task, index) => (
                <Item
                    task={task}
                    key={index}
                    index={index}
                    setTaskList={setTaskList}
                />
            ))}
        </>
    );
}
