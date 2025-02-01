import React, { useState } from "react";
import { FaFileMedical } from "react-icons/fa";
import { CiCalendarDate } from "react-icons/ci";
import { FaRegStickyNote } from "react-icons/fa";
import { TbProgressDown } from "react-icons/tb";
import { RiCopperCoinLine } from "react-icons/ri";
import { IoSend } from "react-icons/io5";
import { formatDistanceToNow } from "date-fns";
import { RiArrowRightDoubleLine } from "react-icons/ri";

const EditTaskModal = ({
  newTask,
  onInputChange,
  confirmEdit,
  showEditModal,
  userInfo,
  // comments
}) => {
  const [comments, setComments] = useState([]);

  const handleTextareaChange = (e) => {
    const { name, value } = e.target;
    onInputChange({ target: { name, value } });
  };

  const handleSendComment = () => {
    if (newTask.comment.trim() !== "") {
      const newComment = {
        text: newTask.comment,
        timestamp: new Date(),
        user: userInfo,
      };

      setComments([...comments, newComment]);
      onInputChange({ target: { name: "comment", value: "" } });
    }
  };

  return (
    <>
      {showEditModal && (
        <div className="fixed w-full h-full overflow-auto top-0 right-0 transform z-50 bg-gray-900  text-white p-10 shadow-2xl">
          <button onClick={confirmEdit}>
            <RiArrowRightDoubleLine className="text-2xl text-gray-500 " />
          </button>
          <div className="flexCenter gap-4">
            <FaFileMedical className="text-blue-400 text-3xl" />
            <input
              type="text"
              name="name"
              placeholder="Task Name"
              className="w-full outline-none my-2 p-2 rounded-lg bg-gray-900 border-none font-bold text-2xl"
              value={newTask.name}
              onChange={onInputChange}
              autoComplete="off"
            />
          </div>
          <div className="flexCenter w-full">
            <div className="flexStart w-[25%] gap-4">
              <TbProgressDown />
              <h1 className="text-white/90">Status</h1>
            </div>
            <select
              name="status"
              value={newTask.status}
              className="w-[75%] flexStart border-none my-2 p-2 px-3 rounded-md bg-gray-800"
              onChange={onInputChange}
            >
              <option value="complete">Complete</option>
              <option value="in progress">In Progress</option>
              <option value="incomplete">Incomplete</option>
            </select>
          </div>
          <div className="flexCenter w-full">
            <div className="flexStart w-[25%] gap-4">
              <RiCopperCoinLine />
              <h1 className="text-white/90">Coin</h1>
            </div>
            <select
              name="coin"
              className="w-[75%] flexStart border-none my-2 p-2 px-3 rounded-md bg-gray-800"
              value={newTask.coin}
              onChange={onInputChange}
            >
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={75}>75</option>
              <option value={100}>100</option>
            </select>
          </div>
          <div className="flexCenter w-full ">
            <div className="flexStart w-[25%] gap-4">
              <CiCalendarDate className="font-bold text-white" />
              <h1 className="text-white/90">Date</h1>
            </div>
            <input
              type="date"
              name="date"
              placeholder="Date"
              className="w-[75%] flexStart border-none my-2 p-2 px-3 rounded-md bg-gray-800 outline-none"
              value={newTask.date}
              onChange={onInputChange}
            />
          </div>
          <div className="flexStart2 w-full">
            <div className="flexStart w-[25%] gap-4 mt-2">
              <FaRegStickyNote className="text-white/90 w-3 h-4" />
              <h1 className="text-white/90">Note</h1>
            </div>
            <textarea
              rows="4"
              placeholder="Add note"
              className="w-[75%] flexStart border-none my-2 p-2 px-3 rounded-md bg-gray-800 outline-none"
              value={newTask.description}
              onChange={handleTextareaChange}
              name="description"
            />
          </div>
          <div className="comments">
            {comments.map((comment, index) => (
              <div key={index} className="flex items-start space-x-2 my-4">
                <img
                  className="inline-block w-8 h-8 object-cover rounded-full"
                  src={comment.user?.photoURL || "user.jpg"}
                  alt="Profile"
                />
                <div>
                  <p className="text-white/90">
                    <span className="font-bold text-sm">
                      {comment.user?.displayName}
                    </span>{" "}
                    <small className="text-[11px] text-gray-300">
                      {formatDistanceToNow(new Date(comment.timestamp), {
                        addSuffix: true,
                      })}
                    </small>
                  </p>
                  <p className="text-white/90 text-sm">{comment.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="my-4">
            <div className="w-full h-[1px] bg-gray-800"></div>
            <div className="w-full flex items-center justify-between space-x-3">
              <div className="w-full flex items-center justify-start gap-2">
                <img
                  className="inline-block w-8 h-8 object-cover rounded-full my-4"
                  src={userInfo?.photoURL || "user.jpg"}
                  alt="Profile"
                />
                <input
                  type="text"
                  name="comment"
                  placeholder="Add a comment..."
                  value={newTask.comment}
                  onChange={onInputChange}
                  className="w-[90%] flexStart border-none my-2 p-2 px-3 rounded-md bg-gray-900 outline-none"
                  autoComplete="off"
                />
              </div>
              <IoSend className="cursor-pointer" onClick={handleSendComment} />
            </div>
            <div className="w-full h-[1px] bg-gray-800"></div>
          </div>
        </div>
      )}
    </>
  );
};

export default EditTaskModal;
