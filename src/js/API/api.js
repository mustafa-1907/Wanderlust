// ------------------------------------------------------------
// ---------------- Main API Url Bulid ------------------------
// ------------------------------------------------------------

export default async function getData(url, meg) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Fetch failed : ", meg);
    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
}
