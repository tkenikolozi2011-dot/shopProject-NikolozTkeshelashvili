const API_KEY = "396f8b5a-818b-4716-accc-6b1dd2107245";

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
