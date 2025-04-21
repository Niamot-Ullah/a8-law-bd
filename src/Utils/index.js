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
  if (isExist) return console.log('Phone Already Added')
    bookings.push(lawyer);
    localStorage.setItem('bookings' , JSON.stringify(bookings))
}

export const removeBooking = id =>{
    const bookings = getBookings()
    const remainingBookings = bookings.filter(lawyer => lawyer.id !== id)
    localStorage.setItem('bookings' , JSON.stringify(remainingBookings))
}