
import { useEffect, useState } from 'react'
import { useData } from './Store/StoreZa'
import { useNavigate } from 'react-router'

 export const ZustanA = () => {
  const { Data, user, getData, getUser, addData, editData, deletedData, toggleTodoStatus, addImage, deleteImage } = useData()

  const navigate = useNavigate()

  const [openAddModal, setOpenAddModal] = useState(false)
  const [openEditModal, setOpenEditModal] = useState(false)
  const [idx, setIdx] = useState(null)

  const [nameinp, setnameinp] = useState('')
  const [descriptioninp, setdescriptioninp] = useState('')
  const [selectedUserId, setSelectedUserId] = useState('')
  const [search, setSearch] = useState('')
const [filterStatus, setFilterStatus] = useState('All')

  useEffect(() => {
    getData()
    getUser()
  }, [])

  const handleEdit = (todo) => {
    setnameinp(todo.name)
    setdescriptioninp(todo.description)
    setSelectedUserId(String(todo.userId))
    setIdx(todo.id)
    setOpenEditModal(true)
  }

  const handleAdd = (e) => {
    e.preventDefault()

    const formdata = new FormData()
    formdata.append('Name', e.target.name.value)
    formdata.append('Description', e.target.description.value)
    formdata.append('UserId', e.target.userid.value)

    if (e.target.image.files[0]) {
      formdata.append('Images', e.target.image.files[0])
    }

    addData(formdata)
    setOpenAddModal(false)
    e.target.reset()
  }

  const handleSave = (e) => {
    e.preventDefault()

    const newTodo = {
      id: idx,
      name: e.target.name.value,
      description: e.target.description.value,
      userId: Number(selectedUserId)
    }

    editData(newTodo)
    setOpenEditModal(false)
  }

  const handleStatus = (id) => {
    toggleTodoStatus(id)
  }

  const handleAddImage = (e, id) => {
    e.preventDefault()

    const formdata = new FormData()
    formdata.append('Images', e.target.image.files[0])

    addImage(id, formdata)
    e.target.reset()
  }

  return (
    <div className="p-6">

      <div className="mb-5 flex gap-3">

      <button onClick={() => setOpenAddModal(true)} className="mb-5 rounded bg-green-600 px-5 py-2 text-white">
        Add Todo
      </button>

  <input type="text" placeholder="Search todo..." value={search} onChange={(e) => setSearch(e.target.value)} className="rounded border p-2"/>

  <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="rounded border p-2">
    <option value="All">All Status</option>
    <option value="Completed">Completed</option>
    <option value="Not Completed">Not Completed</option>
  </select>
</div>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-400 text-left">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-3">Image</th>
              <th className="border p-3">Name</th>
              <th className="border p-3">Description</th>
              <th className="border p-3">Status</th>
              <th className="border p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {Data.filter((e) => e.name.toLowerCase().includes(search.toLowerCase()))
            .filter((e) => filterStatus === 'All' || (filterStatus === 'Completed' ? e.isCompleted : !e.isCompleted))
            .map((e) => (
              <tr key={e.id}>
                <td className="border p-3">

                  {e.images?.map((img) => (
                    <div key={img.id} className="mb-2 flex items-center gap-2">
                      <img src={img.url} className="h-14 w-14 rounded-lg object-cover" />

                      <button onClick={() => deleteImage(img.id)} className="rounded bg-red-500 px-3 py-1 text-white">
                        Delete Image
                      </button>
                    </div>
                  ))}

                  <form onSubmit={(event) => handleAddImage(event, e.id)} className="mt-2 flex flex-col gap-2">
                    <input type="file" name="image" accept="image/*" required />
                    <button type="submit" className="rounded bg-blue-500 px-3 py-1 text-white">
                      Add Image
                    </button>
                  </form>

                </td>

                <td className="border p-3">{e.name}</td>
                <td className="border p-3">{e.description}</td>

                <td className="border p-3">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={e.isCompleted}
                      onChange={() => handleStatus(e.id)}
                      className="h-5 w-5 cursor-pointer"
                    />

                    <span className={e.isCompleted ? 'font-semibold text-green-600' : 'font-semibold text-red-600'}>
                      {e.isCompleted ? 'Completed' : 'Not Completed'}
                    </span>
                  </div>
                </td>

                <td className="border p-3">
                  <div className="flex gap-2">
                    <button onClick={() => handleEdit(e)} className="rounded bg-blue-500 px-3 py-1 text-white">
                      Edit
                    </button>

                    <button onClick={() => navigate(`/info/${e.id}`)} className="rounded bg-gray-500 px-3 py-1 text-white">
                      Info
                    </button>

                    <button onClick={() => deletedData(e.id)} className="rounded bg-red-500 px-3 py-1 text-white">
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {openAddModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
          <form onSubmit={handleAdd} className="w-full max-w-md rounded bg-white p-5">

            <h2 className="mb-4 text-xl font-bold">Add Todo</h2>

            <div className="flex flex-col gap-3">
              <input name="name" placeholder="Name" required className="rounded border p-2" />

              <input name="description" placeholder="Description" required className="rounded border p-2" />

              <select name="userid" required className="rounded border p-2">
                <option value="">Select User</option>
                {user.map((e) => (
                  <option key={e.id} value={e.id}>{e.name}</option>
                ))}
              </select>

              <input name="image" type="file" accept="image/*" className="rounded border p-2" />
            </div>

            <div className="mt-4 flex gap-2">
              <button type="submit" className="rounded bg-green-600 px-4 py-2 text-white">
                Add
              </button>

              <button type="button" onClick={() => setOpenAddModal(false)} className="rounded bg-gray-400 px-4 py-2 text-white">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {openEditModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
          <form onSubmit={handleSave} className="w-full max-w-md rounded bg-white p-5">

            <h2 className="mb-4 text-xl font-bold">Edit Todo</h2>

            <div className="flex flex-col gap-3">
              <input defaultValue={nameinp} name="name" placeholder="Name" required className="rounded border p-2" />

              <input defaultValue={descriptioninp} name="description" placeholder="Description" required className="rounded border p-2" />

              <select
                name="userid"
                value={selectedUserId}
                onChange={(e) => setSelectedUserId(e.target.value)}
                className="rounded border p-2"
              >
                {user.map((e) => (
                  <option key={e.id} value={String(e.id)}>{e.name}</option>
                ))}
              </select>
            </div>

            <div className="mt-4 flex gap-2">
              <button type="submit" className="rounded bg-blue-500 px-4 py-2 text-white">
                Save
              </button>

              <button type="button" onClick={() => setOpenEditModal(false)} className="rounded bg-gray-400 px-4 py-2 text-white">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  )
}

export default ZustanA
