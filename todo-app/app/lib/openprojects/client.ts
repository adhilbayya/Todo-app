const HOST = "http://localhost:8080";
const API_KEY = process.env.OPENPROJECT_API_KEY;
const HEADERS = {
  Authorization: `Basic ${Buffer.from(`apikey:${API_KEY}`).toString("base64")}`,
  "Content-Type": "application/json",
};

interface OPMembership {
  id: number;
  _links: {
    project: { href: string };
    principle: { href: string };
    roles: { href: string };
  };
}

interface OPRole {
  id: number;
  name: string;
}

export async function checkOpenProjectUserExists(email: string) {
  const login = email;
  const found = await fetch(
    `${HOST}/api/v3/users?filters=${JSON.stringify([
      { login: { operator: "=", values: [login] } },
    ])}`,
    { headers: HEADERS }
  ).then((r) => r.json());
  if (found._embedded?.elements?.length) return found._embedded.elements[0];
  return null;
}

export async function ensureUserExists(
  email: string,
  firstName: string,
  lastName: string,
  password?: string
) {
  const login = email;
  const existingUser = await checkOpenProjectUserExists(email);
  if (existingUser) return existingUser;

  return fetch(`${HOST}/api/v3/users`, {
    method: "POST",
    headers: HEADERS,
    body: JSON.stringify({
      login,
      email,
      firstName,
      lastName,
      status: "active",
      language: "en",
      admin: false,
      password: password,
    }),
  }).then((r) => r.json());
}

export async function createProjectForUser(
  name: string,
  userId: number,
  description?: string,
  status?: string
) {
  const post = await fetch(`${HOST}/api/v3/projects`, {
    method: "POST",
    headers: HEADERS,
    body: JSON.stringify({
      name,
      identifier: name.toLowerCase().replace(/[^a-z0-9-]/g, "-") + Date.now(),
      active: true,
      description: description ? { raw: description } : undefined,
      statusExplanation: status ? { raw: status } : undefined,
    }),
  }).then((r) => r.json());

  const roles = await fetch(`${HOST}/api/v3/roles`, { headers: HEADERS }).then(
    (role) => role.json()
  );

  const roleId = roles._embedded?.elements.find(
    (role: OPRole) => role.name === "Project Manager"
  )?.id;

  if (roleId)
    await fetch(`${HOST}/api/v3/memberships`, {
      method: "POST",
      headers: HEADERS,
      body: JSON.stringify({
        _links: {
          project: { href: `/api/v3/projects/${post.id}` },
          principal: { href: `/api/v3/users/${userId}` },
          roles: [{ href: `/api/v3/roles/${roleId}` }],
        },
      }),
    });
  return post;
}

export async function getProjectsForUser(userId: number) {
  const memberships = await fetch(
    `${HOST}/api/v3/memberships?filters=${JSON.stringify([
      { principal: { operator: "=", values: [String(userId)] } },
    ])}`,
    { headers: HEADERS }
  ).then((role) => role.json());
  const id = (memberships._embedded?.elements || []).map(
    (member: OPMembership) => member._links.project.href.split("/").pop()
  );

  if (!id.length) return [];

  const project = await fetch(
    `${HOST}/api/v3/projects?filters=${JSON.stringify([
      { id: { operator: "=", values: id } },
    ])}`,
    { headers: HEADERS }
  ).then((r) => r.json());

  return project._embedded?.elements || [];
}
