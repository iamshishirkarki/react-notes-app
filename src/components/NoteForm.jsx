import { useState } from "react";

// const NoteForm = () => {
//   const [title, setTitle] = useState("");
//   const [priority, setPriority] = useState("Medium");
//   const [category, setCategory] = useState("Work");
//   const [description, setDescription] = useState("");

const NoteForm = ({ notes, setNotes }) => {
  const [formData, setFormData] = useState({
    title: "",
    category: "work",
    priority: "Medium",
    description: "",
  });

  const [isFormVisible, setIsFormVisible] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    //validation
    if (!formData.title || !formData.description) return;

    //create note object
    const newNote = { id: Date.now(), ...formData };

    //Add notes to state
    setNotes([newNote, ...notes]);

    // Reset Form Data
    setFormData({
      title: "",
      category: "work",
      priority: "Medium",
      description: "",
    });
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsFormVisible(!isFormVisible)}
        className="w-full bg-gray-100 border border-gray-300 text-purple-800 py-2 rounded-lg cursor-pointer hover:bg-purple-200 hover:border-purple-300 transition mb-4"
      >
        {isFormVisible ? "Hide Form ❌" : "Add New Note ➕"}
      </button>

      {/* Form */}
      {isFormVisible && (
        <form onSubmit={handleSubmit} className="mb-6">
          {/* Title */}
          <div className="mb-4">
            <label htmlFor="title" className="block font-semibold">
              Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              className="w-full p-2 border rounded-lg"
              // value={title}
              // onChange={(e) => setTitle(e.target.value)}
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          {/* Priority & Category */}
          <div className="grid md:grid-cols-2 gap-5">
            {/* Priority */}
            <div>
              <label
                htmlFor="priority"
                className="block mb-2 font-semibold text-black-700"
              >
                Priority
              </label>

              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                // value={priority}
                // onChange={(e) => setPriority(e.target.value)}

                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition-all duration-300 focus:border-purple-500 focus:ring-4 focus:ring-purple-200"
              >
                <option value="High">High 🔴</option>
                <option value="Medium">Medium 🟡</option>
                <option value="Low">Low 🟢</option>
              </select>
            </div>

            {/* Category */}
            <div>
              <label
                htmlFor="category"
                className="block mb-2 font-semibold text-black-700"
              >
                Category
              </label>

              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                // value={category}
                // onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition-all duration-300 focus:border-purple-500 focus:ring-4 focus:ring-purple-200"
              >
                <option value="Work">💼 Work</option>
                <option value="Personal">🏠 Personal</option>
                <option value="Ideas">💡 Ideas</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="mb-4 pt-3">
            <label htmlFor="description" className="block font-semibold">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              type="text"
              className="w-full p-2 border rounded-lg"
              value={formData.description}
              onChange={handleChange}
              // value={description}
              // onChange={(e) => setDescription(e.target.value)}
            >
              {" "}
            </textarea>
          </div>
          <button className="w-full bg-purple-500 text-white py-2 rounded-lg cursor-pointer hover:bg-purple-600">
            Add Note
          </button>
        </form>
      )}
    </>
  );
};
export default NoteForm;
