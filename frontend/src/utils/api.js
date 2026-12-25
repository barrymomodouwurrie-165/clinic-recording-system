const OFFLINE = "Can't reach the clinic system. Check the internet and try again.";

function csrfToken() {
  return document.cookie.match(/(?:^|; )csrftoken=([^;]+)/)?.[1] || "";
}

export async function callApi(method, path, data) {
  let response;
  let body;
  try {
    response = await fetch(`/api/${path}`, {
      method,
      headers: { "Content-Type": "application/json", "X-CSRFToken": csrfToken() },
      body: data ? JSON.stringify(data) : undefined,
    });
    body = await response.json();
  } catch {
    throw Object.assign(new Error(OFFLINE), { status: response?.status || 0 });
  }
  if (!response.ok) throw Object.assign(new Error(body.error || OFFLINE), { status: response.status });
  return body;
}
