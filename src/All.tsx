
import { useState, useEffect, useRef } from 'react'
import type { Todo } from './Store/usertype'
import { useGetTodoFullInfiniteQuery, useGetuserQuery, useAddDataMutation, useEditDataMutation, useDeleteDataMutation, useToggleTodoStatusMutation, useAddImageMutation, useDeleteImageMutation } from './Store/users'

const ReduxA = () => {
  const { data, refetch, fetchNextPage, fetchPreviousPage, hasNextPage, hasPreviousPage, isFetching, isFetchingNextPage } = useGetTodoFullInfiniteQuery(null)

  const loader = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage()
      }
    })

    if (loader.current) {
      observer.observe(loader.current)gj
    }

    return () => observer.disconnect()
  }, [hasNextPage, isFetchingNextPage, fetchNextPage])

  const { data: users } = useGetuserQuery(null)

  const [addData] = useAddDataMutation()
  const [editData] = useEditDataMutation()
  const [deleteData] = useDeleteDataMutation()
  const [toggleTodoStatus] = useToggleTodoStatusMutation()
  const [addImage] = useAddImageMutation()
  const [deleteImage] = useDeleteImageMutation()

  const [openAddModal, setOpenAddModal] = useState(false)
  const [openEditModal, setOpenEditModal] = useState(false)
  const [idx, setIdx] = useState(0)
  const [nameinp, setnameinp] = useState('')
  const [descriptioninp, setdescriptioninp] = useState('')
  const [selectedUserId, setSelectedUserId] = useState('')
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')

  const handleDelete = async (id: number) => {
    await deleteData(id)
  }

  const handleAdd = async (e: any) => {
    e.preventDefault()
    const formdata = new FormData()
    formdata.append('Name', e.target.name.value)
    formdata.append('Description', e.target.description.value)
    formdata.append('UserId', e.target.userid.value)
    formdata.append('Images', e.target.image.files[0])

    await addData(formdata)
    setOpenAddModal(false)
    e.target.reset()
  }

  const handleEdit = (todo: Todo) => {
    setnameinp(todo.name)
    setdescriptioninp(todo.description)
    setSelectedUserId(String(todo.userId))
    setIdx(todo.id)
    setOpenEditModal(true)
  }

  const handleSave = async (e: any) => {
    e.preventDefault()
    const newTodo = { id: idx, name: e.target.name.value, description: e.target.description.value, userId: Number(selectedUserId) }
    await editData(newTodo)
    setOpenEditModal(false)
  }

  const handleStatus = async (el: Todo) => {
    await toggleTodoStatus(el.id)
  }

  const handleAddImage = async (e: any, id: number) => {
    e.preventDefault()
    const formdata = new FormData()
    formdata.append('Images', e.target.image.files[0])
    await addImage({ id: id, formData: formdata })
    e.target.reset()
  }

  const handleDeleteImage = async (id: number) => {
    await deleteImage(id)
  }

  const handleNextPage = async () => {
    if (hasNextPage) {
      await fetchNextPage()
    }
  }

  const handlePreviousPage = async () => {
    if (hasPreviousPage) {
      await fetchPreviousPage()
    }
  }

  const handleRefetch = async () => {
    await refetch()
  }

  return (
   <div className="min-h-screen p-4 md:p-8">
     <div className="mx-auto max-w-6xl">

   <div className="mb-5 flex flex-wrap gap-3">
     <button onClick={() => setOpenAddModal(true)} className="rounded-lg bg-green-600 px-5 py-3 text-white">+ Add Todo</button>
     <input type="text" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} className="rounded-lg border p-3" />
     <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="rounded-lg border p-3">
   <option value="All">All Status</option>
   <option value="Completed">Completed</option>
   <option value="Not Completed">Not Completed</option>
     </select>
     <button onClick={handleRefetch} className="rounded-lg bg-blue-600 px-5 py-3 text-white">Refetch</button>
   </div>

   <div className="w-full overflow-x-auto rounded-xl shadow-md">
     <table className="w-full border-collapse bg-white text-left">
   <thead className="bg-gray-100">
     <tr>
   <th className="p-4">Image</th>
   <th className="p-4">Name</th>
   <th className="p-4">Description</th>
   <th className="p-4">Status</th>
   <th className="p-4">Actions</th>
     </tr>
   </thead>

   <tbody>
     {data?.pages?.map((page) => (
   page.data?.filter((el: Todo) => el.name.toLowerCase().includes(search.toLowerCase())).filter((el: Todo) => filterStatus === 'All' || (filterStatus === 'Completed' && el.isCompleted) || (filterStatus === 'Not Completed' && !el.isCompleted)).map((el: Todo) => (
     <tr key={el.id} className="border-t">
   <td className="p-4">
     {el.images?.map((img) => (
   <div key={img.id} className="mb-2 flex items-center gap-2">
     <img src={img.url} alt="Todo" className="h-14 w-14 rounded-lg object-cover" />
     <button onClick={() => handleDeleteImage(img.id)} className="rounded-lg bg-red-600 px-3 py-2 text-white">Delete Image</button>
   </div>
     ))}
     <form onSubmit={(e) => handleAddImage(e, el.id)}>
   <input type="file" name="image" accept="image/*" required />
   <button type="submit" className="rounded-lg bg-blue-600 px-3 py-2 text-white">Add Image</button>
     </form>
   </td>

   <td className="p-4 font-semibold">{el.name}</td>
   <td className="p-4 text-sm">{el.description}</td>

   <td className="p-4">
     <div className="flex items-center gap-2">
   <input type="checkbox" checked={el.isCompleted} onChange={() => handleStatus(el)} className="h-5 w-5 cursor-pointer" />
   <span className={el.isCompleted ? 'font-semibold text-green-600' : 'font-semibold text-red-600'}>{el.isCompleted ? 'Completed' : 'Not Completed'}</span>
     </div>
   </td>

   <td className="p-4">
     <div className="flex gap-2">
   <button onClick={() => handleEdit(el)} className="rounded-lg bg-green-600 px-3 py-2 text-white">Edit</button>
   <button onClick={() => handleDelete(el.id)} className="rounded-lg bg-red-600 px-3 py-2 text-white">Delete</button>
     </div>
   </td>
     </tr>
   ))
     ))}
   </tbody>
     </table>
   </div>

   <div ref={loader} className="mt-5 p-4 text-center">
     {isFetchingNextPage && 'Loading more todos...'}
     {data && !hasNextPage && !isFetching && 'No more todos'}
   </div>

   <div className="mt-5 flex flex-wrap items-center gap-3">
     <button onClick={handlePreviousPage} disabled={!hasPreviousPage || isFetching} className="rounded-lg bg-gray-600 px-5 py-3 text-white disabled:opacity-40">Previous Page</button>
     <span>Page: {data?.pageParams[0] ?? 1}</span>
     <button onClick={handleNextPage} disabled={!hasNextPage || isFetching} className="rounded-lg bg-blue-600 px-5 py-3 text-white disabled:opacity-40">{isFetching ? 'Loading...' : 'Next Page'}</button>
   </div>

   {openAddModal && (
     <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
   <form onSubmit={handleAdd} className="grid w-full max-w-md gap-4 rounded-xl bg-white p-6">
     <h2 className="text-xl font-bold">Add Todo</h2>
     <input name="name" placeholder="Name" required className="rounded-lg border p-3" />
     <input name="description" placeholder="Description" required className="rounded-lg border p-3" />
     <select name="userid" required className="rounded-lg border p-3">
   <option value="">Select User</option>
   {users?.user.map((el) => <option key={el.id} value={el.id}>{el.name}</option>)}
     </select>
     <input name="image" type="file" accept="image/*" className="rounded-lg border p-3" />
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
     <input name="name" defaultValue={nameinp} placeholder="Name" required className="rounded-lg border p-3" />
     <input name="description" defaultValue={descriptioninp} placeholder="Description" required className="rounded-lg border p-3" />
     <select name="userid" value={selectedUserId} onChange={(e) => setSelectedUserId(e.target.value)} className="rounded-lg border p-3">
   {users?.user.map((el) => <option key={el.id} value={String(el.id)}>{el.name}</option>)}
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

export default ReduxA
