const API_KEY = "0ba441e4-9d65-4499-a808-cd705a36171e";

export async function getData(url) {
  try {
    const resp = await fetch(url, {
      method: "GET",
      headers: {
        "X-STEP-KEY": API_KEY,
        "Content-Type": "application/json",
      },
    });
    console.log(resp);

    if (!resp.ok) {
      throw new Error(`http error: ${resp.status}`);
    }

    return resp.json();
  } catch (error) {
    console.log("დაფიქსირდა შეცდომა", error);
  }
}
