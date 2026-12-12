
import { atom } from 'jotai'

export const Data = atom([
  {
    id: 1,
    name: 'John Smith',
    age: 25,
    email: 'john@gmail.com',
    phone: '+992 900 111 222',
    city: 'Dushanbe',
    status: 'Active',
    image: 'https://i.pravatar.cc/150?img=12'
  },
  {
    id: 2,
    name: 'Emma Wilson',
    age: 22,
    email: 'emma@gmail.com',
    phone: '+992 900 333 444',
    city: 'Khujand',
    status: 'Inactive',
    image: 'https://i.pravatar.cc/150?img=47'
  },
  {
    id: 3,
    name: 'Michael Brown',
    age: 30,
    email: 'michael@gmail.com',
    phone: '+992 900 555 666',
    city: 'Kulob',
    status: 'Active',
    image: 'https://i.pravatar.cc/150?img=33'
  }
])

export const deleteUser = atom(null, (get, set, id) => {
  set(Data, get(Data).filter((e) => e.id !== id))
})

export const addUser = atom(null, (get, set, user) => {
  set(Data, [...get(Data), user])
})

export const editUser = atom(null, (get, set, user) => {
  set(Data, get(Data).map((e) => e.id === user.id ? user : e))
})
