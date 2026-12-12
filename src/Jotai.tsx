
import { useAtom } from 'jotai'
import { useState } from 'react'
import { Data, addUser, deleteUser, editUser } from './Store/atomJs'
import Jotaia from './Jotaia'

const Jotai = () => {
  const [count] = useAtom(Data)
  const [, addData] = useAtom(addUser)
  const [, deletedData] = useAtom(deleteUser)
  const [, editData] = useAtom(editUser)

  const [openAddModal, setOpenAddModal] = useState(false)
  const [openEditModal, setOpenEditModal] = useState(false)
  const [idx, setIdx] = useState(null)

  const [nameinp, setnameinp] = useState('')
  const [ageinp, setageinp] = useState('')
  const [emailinp, setemailinp] = useState('')
  const [phoneinp, setphoneinp] = useState('')
  const [cityinp, setcityinp] = useState('')
  const [statusinp, setstatusinp] = useState('Active')
  const [imageinp, setimageinp] = useState('')

  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')

  const handleEdit = (user) => {
    setnameinp(user.name)
    setageinp(user.age)
    setemailinp(user.email)
    setphoneinp(user.phone)
    setcityinp(user.city)
    setstatusinp(user.status)
    setimageinp(user.image)
    setIdx(user.id)
    setOpenEditModal(true)
  }

  const handleAdd = (e) => {
    e.preventDefault()

    const newUser = {
      id: Date.now(),
      name: e.target.name.value,
      age: e.target.age.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      city: e.target.city.value,
      status: e.target.status.value,
      image: e.target.image.value
    }

    addData(newUser)
    setOpenAddModal(false)
  }

  const handleSave = (e) => {
    e.preventDefault()

    const newUser = {
      id: idx,
      name: e.target.name.value,
      age: e.target.age.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      city: e.target.city.value,
      status: e.target.status.value,
      image: e.target.image.value
    }

    editData(newUser)
    setOpenEditModal(false)
  }

  return (
    <div className="p-6">

      <h1>Jotai Synchron</h1>
      <br />

      <button onClick={() => setOpenAddModal(true)} className="mb-5 rounded bg-green-600 px-5 py-2 text-white">
        Add User
      </button>

      <input type="text" placeholder="Search user..." value={search} onChange={(e) => setSearch(e.target.value)} className="mb-5 rounded border p-2"/>

      <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="mb-5 ml-3 rounded border p-2">
        <option value="All">All Status</option>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-400 text-left">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-3">Image</th>
              <th className="border p-3">Name</th>
              <th className="border p-3">Age</th>
              <th className="border p-3">Email</th>
              <th className="border p-3">Phone</th>
              <th className="border p-3">City</th>
              <th className="border p-3">Status</th>
              <th className="border p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {count
              .filter((e) => e.name.toLowerCase().includes(search.toLowerCase()))
              .filter((e) => filterStatus === 'All' || e.status === filterStatus)
              .map((e) => (
                <tr key={e.id}>
                  <td className="border p-3">
                    <img src={e.image} alt={e.name} className="h-10 w-10 rounded-full" />
                  </td>
                  <td className="border p-3">{e.name}</td>
                  <td className="border p-3">{e.age}</td>
                  <td className="border p-3">{e.email}</td>
                  <td className="border p-3">{e.phone}</td>
                  <td className="border p-3">{e.city}</td>
                  <td className="border p-3">{e.status}</td>
                  <td className="border p-3">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(e)} className="rounded bg-blue-500 px-3 py-1 text-white">
                        Edit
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
            <h2 className="mb-4 text-xl font-bold">Add User</h2>

            <div className="flex flex-col gap-3">
              <input name="name" placeholder="Name" required className="rounded border p-2" />
              <input name="age" type="text" placeholder="Age" required className="rounded border p-2" />
              <input name="email" type="text" placeholder="Email" required className="rounded border p-2" />
              <input name="phone" placeholder="Phone" required className="rounded border p-2" />
              <input name="city" placeholder="City" required className="rounded border p-2" />
              <select name="status" className="rounded border p-2">
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
              <input name="image" placeholder="Image URL" className="rounded border p-2" />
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
            <h2 className="mb-4 text-xl font-bold">Edit User</h2>

            <div className="flex flex-col gap-3">
              <input defaultValue={nameinp} name="name" placeholder="Name" required className="rounded border p-2" />
              <input defaultValue={ageinp} name="age" type="text" placeholder="Age" required className="rounded border p-2" />
              <input defaultValue={emailinp} name="email" type="text" placeholder="Email" required className="rounded border p-2" />
              <input defaultValue={phoneinp} name="phone" placeholder="Phone" required className="rounded border p-2" />
              <input defaultValue={cityinp} name="city" placeholder="City" required className="rounded border p-2" />
              <select defaultValue={statusinp} name="status" className="rounded border p-2">
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
              <input defaultValue={imageinp} name="image" placeholder="Image URL" className="rounded border p-2" />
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

      <div>
        <br /><br />
        <h1>
          Jotai Acynchron
        </h1>
       

        <Jotaia/>
      </div>

    </div>
  )
}

export default Jotai
