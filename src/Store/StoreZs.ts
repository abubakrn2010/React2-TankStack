
import { create } from 'zustand'

export const useCount = create((set) => {

  const data1 = [
    { id: 1, name: "John Smith", age: 25, email: "john@gmail.com" },
    { id: 2, name: "Emma Wilson", age: 22, email: "emma@gmail.com" },
    { id: 3, name: "Michael Brown", age: 30, email: "michael@gmail.com" }
  ]

  const data2 = [
    { id: 1, phone: "+992 900 111 222", city: "Dushanbe" },
    { id: 2, phone: "+992 900 333 444", city: "Khujand" },
    { id: 3, phone: "+992 900 555 666", city: "Kulob" }
  ]

  const data3 = [
    { id: 1, status: "Active", image: "https://i.pravatar.cc/150?img=12" },
    { id: 2, status: "Inactive", image: "https://i.pravatar.cc/150?img=47" },
    { id: 3, status: "Active", image: "https://i.pravatar.cc/150?img=33" }
  ]

  const alldata = data1.map((el) => {
    const all2 = data2.find((e) => e.id === el.id)
    const all3 = data3.find((e) => e.id === el.id)

    return { ...el, ...all2, ...all3 }
  })

  return {
    count: alldata,

    addData: (user) => set((state) => ({ count: [...state.count, user] })),

    deletedData: (id) => set((state) => ({ count: state.count.filter((e) => e.id !== id) })),

    editData: (user) => set((state) => ({ count: state.count.map((e) => e.id === user.id ? user : e) }))
  }
})
