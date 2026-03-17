const API = import.meta.env.VITE_API_URL

export const getFavorites = async (IdCustomer: number) => {
  const res = await fetch(`${API}/favorites/${IdCustomer}`)
  return res.json()
}

export const addFavorite = async (IdCustomer: number, sayurId: number) => {
  await fetch(`${API}/favorites/${IdCustomer}/${sayurId}`, {
    method: "POST",
  })
}

export const removeFavorite = async (IdCustomer: number, sayurId: number) => {
  await fetch(`${API}/favorites/${IdCustomer}/${sayurId}`, {
    method: "DELETE",
  })
}