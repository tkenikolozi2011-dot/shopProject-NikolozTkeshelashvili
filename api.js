const API_KEY = "98f59f67-f226-401b-af39-43ac48b4a504";

function getHeaders() {
  const headers = {
    "X-STEP-KEY": API_KEY,
    "Content-Type": "application/json",
  };
  const token = localStorage.getItem("accessToken");

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

export async function getData(url) {
  try {
    const resp = await fetch(url, {
      method: "GET",
      headers: getHeaders(),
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

export async function postData(url, userData) {
  const resp = await fetch(url, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(userData),
  });

  if (!resp.ok) {
    throw new Error(`http error: ${resp.status}`);
  }

  return resp.json();
}

export async function putData(url, userData) {
  const resp = await fetch(url, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify(userData),
  });

  if (!resp.ok) {
    throw new Error(`http error: ${resp.status}`);
  }

  return resp.json();
}
