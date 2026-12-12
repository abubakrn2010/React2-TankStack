import { useState } from 'react'
import { useAtom } from 'jotai'
import { useNavigate } from 'react-router'
import { getDataAtom, getUserAtom, addDataAtom, editDataAtom, deleteDataAtom, toggleTodoStatusAtom, addImageAtom, deleteImageAtom } from './Store/atomja'

export const Jotaia = () => {
  const [data, refereshData] = useAtom(getDataAtom)
  const [user] = useAtom(getUserAtom)

  const [, adddata] = useAtom(addDataAtom)
  const [, editdata] = useAtom(editDataAtom)
  const [, deletedata] = useAtom(deleteDataAtom)
  const [, toggleStatus] = useAtom(toggleTodoStatusAtom)
  const [, addImage] = useAtom(addImageAtom)
  const [, deleteImage] = useAtom(deleteImageAtom)

  const navigate = useNavigate()

  const [openAddModal, setOpenAddModal] = useState(false)
  const [openEditModal, setOpenEditModal] = useState(false)
  const [idx, setIdx] = useState(0)

  const [nameinp, setnameinp] = useState('')
  const [descriptioninp, setdescriptioninp] = useState('')
  const [selectedUserId, setSelectedUserId] = useState('')

  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')

  const handleAdd = async (e: any) => {
    e.preventDefault()

    const formdata = new FormData()
    formdata.append('Name', e.target.name.value)
    formdata.append('Description', e.target.description.value)
    formdata.append('UserId', e.target.userid.value)
    formdata.append('Images', e.target.image.files[0])
    

    await adddata(formdata)
    refereshData()

    setOpenAddModal(false)
    e.target.reset()
  }

  const handleEdit = (todo: any) => {
    setnameinp(todo.name)
    setdescriptioninp(todo.description)
    setSelectedUserId(String(todo.userId))
    setIdx(todo.id)
    setOpenEditModal(true)
  }

  const handleSave = async (e: any) => {
    e.preventDefault()

    const newTodo = {
      id: idx,
      name: e.target.name.value,
      description: e.target.description.value,
      userId: Number(selectedUserId),
    }

    await editdata(newTodo)
    refereshData()

    setOpenEditModal(false)
  }

  const handleStatus = async (id: number) => {
    await toggleStatus(id)
    refereshData()
  }

  const handleDelete = async (id: number) => {
    await deletedata(id)
    refereshData()
  }

  const handleAddImage = async (e: any, id: number) => {
    const formdata = new FormData()
    formdata.append('Images', e.target.files[0])

    await addImage({ id, formdata })
    await refereshData()

    e.target.value = ''
  }

  const handleDeleteImage = async (imageId: number) => {
    await deleteImage(imageId)
    await refereshData()
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex justify-between">
          <button onClick={() => setOpenAddModal(true)} className="rounded-lg bg-green-600 px-5 py-3 text-white">+ Add Todo</button>
        </div>

        <div className="mb-5 flex flex-wrap gap-3">
          <input type="text" placeholder="Search by name..." value={search} onChange={(e) => setSearch(e.target.value)} className="rounded-lg border p-3" />
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="rounded-lg border p-3">
            <option value="All">All</option>
            <option value="Completed">Completed</option>
            <option value="Not Completed">Not Completed</option>
          </select>
        </div>

        <div className="w-full overflow-x-auto rounded-xl shadow-md">
          <table className="w-full border-collapse bg-white text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4">Images</th>
                <th className="p-4">Name</th>
                <th className="p-4">Description</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {data?.data?.filter((el: any) => el.name.toLowerCase().includes(search.toLowerCase())).filter((el: any) => filterStatus === 'All' || (filterStatus === 'Completed' && el.isCompleted) || (filterStatus === 'Not Completed' && !el.isCompleted)).map((el: any) => (
                <tr key={el.id} className="border-t">
                  <td className="p-4">
                    <div className="flex flex-wrap gap-2">
                      {el.images?.map((img: any) => (
                        <div key={img.id} className="relative">
                          <img src={img.url} className="h-16 w-16 rounded-lg object-cover" />
                          <button onClick={() => handleDeleteImage(img.id)} className="absolute -right-2 -top-2 rounded-full bg-red-600 px-2 text-white">X</button>
                        </div>
                      ))}
                    </div>
                    <input type="file" accept="image/*" onChange={(e) => handleAddImage(e, el.id)} className="mt-2 w-40 text-sm" />
                  </td>

                  <td className="p-4 font-semibold">{el.name}</td>
                  <td className="p-4 text-sm">{el.description}</td>

                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <input type="checkbox" checked={el.isCompleted} onChange={() => handleStatus(el.id)} className="h-5 w-5 cursor-pointer" />
                      <span className={el.isCompleted ? 'font-semibold text-green-600' : 'font-semibold text-red-600'}>{el.isCompleted ? 'Completed' : 'Not Completed'}</span>
                    </div>
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(el)} className="rounded-lg bg-green-600 px-3 py-2 text-white">Edit</button>
                      <button onClick={() => navigate(`/info/${el.id}`)}>Info</button>
                      <button onClick={() => handleDelete(el.id)} className="rounded-lg bg-red-600 px-3 py-2 text-white">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {openAddModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
            <form onSubmit={handleAdd} className="grid w-full max-w-md gap-4 rounded-xl bg-white p-6">
              <h2 className="text-xl font-bold">Add Todo</h2>
              <input name="name" placeholder="Name" required className="rounded-lg border p-3" />
              <input name="description" placeholder="Description" required className="rounded-lg border p-3" />
              <select name="userid" required className="rounded-lg border p-3">
                <option value="">Select User</option>
                {user?.data?.map((el: any) => <option key={el.id} value={el.id}>{el.name}</option>)}
              </select>
              <input name="image" type="file" accept="image/*" required className="rounded-lg border p-3" />
              <div className="flex gap-3">
                <button type="submit" className="flex-1 rounded-lg bg-green-600 py-3 text-white">Add</button>
                <button type="button" onClick={() => setOpenAddModal(false)} className="flex-1 rounded-lg bg-gray-200 py-3">Cancel</button>
              </div>
            </form>
          </div>
        )}

        {openEditModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
            <form onSubmit={handleSave} className="grid w-full max-w-md gap-4 rounded-xl bg-white p-6">
              <h2 className="text-xl font-bold">Edit Todo</h2>
              <input name="name" defaultValue={nameinp} placeholder="Name" required className="rounded-lg border p-3" key={idx + 'name'} />
              <input name="description" defaultValue={descriptioninp} placeholder="Description" required className="rounded-lg border p-3" key={idx + 'description'} />
              <select name="userid" value={selectedUserId} onChange={(e) => setSelectedUserId(e.target.value)} className="rounded-lg border p-3">
                {user?.data?.map((el: any) => <option key={el.id} value={String(el.id)}>{el.name}</option>)}
              </select>
              <div className="flex gap-3">
                <button type="submit" className="flex-1 rounded-lg bg-green-600 py-3 text-white">Save</button>
                <button type="button" onClick={() => setOpenEditModal(false)} className="flex-1 rounded-lg bg-gray-200 py-3">Cancel</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}

export default Jotaia