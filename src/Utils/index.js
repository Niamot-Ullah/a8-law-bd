import { Bounce, toast } from "react-toastify"

export const getBookings = () => {

    const bookings = localStorage.getItem('bookings')
    if (bookings){
        return JSON.parse(bookings)
    }
    else{
        return []
    } 
}

export const addBooking = lawyer =>{
    const bookings = getBookings();
    const isExist = bookings.find(l => l.id === lawyer.id)
  if (isExist) return toast.error('Appointment is already added!', {
    position: "bottom-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "colored",
    transition: Bounce,
    });
    bookings.push(lawyer);
  toast.success('Appointment Added Successfully!', {
    position: "bottom-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "colored",
    transition: Bounce,
    });
    localStorage.setItem('bookings' , JSON.stringify(bookings))
}

export const removeBooking = id =>{
    const bookings = getBookings()
    const remainingBookings = bookings.filter(lawyer => lawyer.id !== id)
    toast.warn('Appointment Cancelled Successfully!', {
        position: "bottom-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
        });
    localStorage.setItem('bookings' , JSON.stringify(remainingBookings))
}