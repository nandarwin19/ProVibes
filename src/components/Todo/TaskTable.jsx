import React, { useState } from "react";
import Profile from "./Profile";
import TaskInput from "./TaskInput";
import TaskList from "./TaskList";
import BlackoutOverlay from "./BlackoutOverlay";
import EditTaskModal from "./EditTaskModal";
import Title from "./Title";
import Forest from "./Forest";
import useAuth from "../../utils/useAuth";
import { useSelector } from "react-redux";

const TaskTable = ({ sidebarCollapsed }) => {
  const { auth } = useAuth();
  const user = useSelector((store) => store.user);
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({
    name: "",
    status: "",
    coin: "",
    date: "",
    description: "",
    comments: [],
  });
  const [editTaskName, setEditTaskName] = useState(null);
  const [taskToDeleteIndex, setTaskToDeleteIndex] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [isBlackout, setIsBlackout] = useState(false);
  const [filter, setFilter] = useState("all");
  const [clickedTaskIndex, setClickedTaskIndex] = useState(null);

  // Profile state
  const [profile, setProfile] = useState({
    img: "",
    xp: 0,
    totalCoins: 0,
    level: 1,
  });

  // State for handling image input
  const [imageInput, setImageInput] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile((prevProfile) => ({
          ...prevProfile,
          img: reader.result, // Set the profile image to the base64 representation
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddTask = () => {
    if (newTask.name.trim() !== "") {
      const taskToAddOrUpdate = {
        ...newTask,
        coin: Number(newTask.coin),
      };

      if (editTaskName !== null) {
        const updatedTasks = tasks.map((task) =>
          task.name === editTaskName ? taskToAddOrUpdate : task
        );
        setTasks(updatedTasks);

        // Subtract the previous coin value if the previous task was completed
        const previousTask = tasks.find((task) => task.name === editTaskName);
        if (previousTask && previousTask.status === "complete") {
          setProfile((prevProfile) => ({
            ...prevProfile,
            totalCoins: prevProfile.totalCoins - previousTask.coin,
            xp: prevProfile.xp - previousTask.coin,
          }));
        }

        // Add coins to the profile when a task is completed
        if (taskToAddOrUpdate.status === "complete") {
          setProfile((prevProfile) => {
            let newXP = prevProfile.xp + taskToAddOrUpdate.coin;
            let newLevel = prevProfile.level;
            let totalCoins = prevProfile.totalCoins + taskToAddOrUpdate.coin;

            // Level up logic
            if (newXP >= 100) {
              newXP = 0; // reset XP to 0
              newLevel++; // increase level
            }

            // Return the updated state
            return {
              ...prevProfile,
              xp: newXP,
              level: newLevel,
              totalCoins: totalCoins,
            };
          });
        }

        setEditTaskName(null);
      } else {
        setTasks([...tasks, taskToAddOrUpdate]);

        // Check and update the profile when a task is completed
        if (taskToAddOrUpdate.status === "complete") {
          setProfile((prevProfile) => {
            let newXP = prevProfile.xp + taskToAddOrUpdate.coin;
            let newLevel = prevProfile.level;
            let totalCoins = prevProfile.totalCoins + taskToAddOrUpdate.coin;

            // Level up logic
            if (newXP >= 100) {
              newXP = 0; // reset XP to 0
              newLevel++; // increase level
            }

            // Return the updated state
            return {
              ...prevProfile,
              xp: newXP,
              level: newLevel,
              totalCoins: totalCoins,
            };
          });
        }
      }

      // Reset the task input
      setNewTask({
        name: "",
        status: "",
        coin: "",
        date: "",
        description: "",
      });
    }
  };

  const handleTaskClick = (index) => {
    // Toggle the clicked task index
    setClickedTaskIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  const resetBlackout = () => {
    setIsBlackout(false);
    setShowEditModal(false);
    handleAddTask();
  };

  const confirmEdit = () => {
    handleAddTask();
    setShowEditModal(false);
    resetBlackout();
  };

  //  Use names to prevent unexpected results. If you use index, it will delete the same index
  const handleDeleteTask = (name) => {
    const updatedTasks = tasks.filter((task) => task.name !== name);
    setTasks(updatedTasks);
    setTaskToDeleteIndex(null);
  };

  const handleEditTask = (name) => {
    const foundTask = tasks.find((task) => task.name === name);

    if (foundTask) {
      setNewTask(foundTask);
      setEditTaskName(name);
      setShowEditModal(true);
      setIsBlackout(true);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Limit task name to 20 characters
    const truncatedValue = name === "name" ? value.slice(0, 20) : value;

    setNewTask({ ...newTask, [name]: truncatedValue });
  };

  const filterTasks = () => {
    switch (filter) {
      case "complete":
        return tasks.filter((task) => task.status === "complete");
      case "inprogress":
        return tasks.filter((task) => task.status === "in progress");
      case "incomplete":
        return tasks.filter((task) => task.status === "incomplete");
      case "planned":
        return tasks.filter((task) => task.status !== "complete");
      case "all":
        return tasks;
      default:
        return tasks;
    }
  };

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  return (
    <div className="flex min-h-screen -mt-8">
      <div
        className={`mx-auto relative min-h-full ${
          sidebarCollapsed
            ? "max-w-[calc(1440px - 256px)]"
            : "max-w-[calc(1440px - 64px)]"
        }`}
      >
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 relative mt-[100px]">
          {/* Sidebar-like column for Profile, Forest, Calendar, and Graph */}
          <div className="col-span-3 flex flex-col space-y-4">
            <Profile
              profile={profile}
              onImageChange={handleImageChange}
              setImageInput={setImageInput}
              imageInput={imageInput}
            />

            <Forest />
          </div>

          {/* Main content column for TaskInput, TaskList, and modals */}
          <div className="col-span-9">
            <Title onFilterChange={handleFilterChange} />
            <TaskInput
              newTask={newTask}
              onInputChange={handleInputChange}
              onAddTask={handleAddTask}
            />
            <TaskList
              tasks={filterTasks()}
              onEditTask={handleEditTask}
              onDeleteTask={handleDeleteTask}
              onTaskClick={handleTaskClick}
              clickedTaskIndex={clickedTaskIndex}
            />
            <BlackoutOverlay
              isBlackout={isBlackout}
              resetBlackout={resetBlackout}
            />
          </div>
        </div>
      </div>
      {showEditModal && (
        <div className="fixed w-1/2 min-h-screen top-0 right-0 transform z-50 py-14 bg-[#F0F0F0] text-black/70 p-10 shadow-2xl space-y-4 overflow-y-scroll">
          <EditTaskModal
            newTask={newTask}
            setNewTask={setNewTask}
            onInputChange={handleInputChange}
            confirmEdit={confirmEdit}
            showEditModal={showEditModal}
            userInfo={user}
          />
        </div>
      )}
    </div>
  );
};

export default TaskTable;
