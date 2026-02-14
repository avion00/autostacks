const API_BASE = import.meta.env.VITE_API_URL || '/api';

interface RequestOptions {
  method?: string;
  body?: any;
  headers?: Record<string, string>;
  isFormData?: boolean;
}

async function request<T = any>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, headers = {}, isFormData = false } = options;

  const token = localStorage.getItem('access_token');
  const defaultHeaders: Record<string, string> = {};

  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }
  if (!isFormData) {
    defaultHeaders['Content-Type'] = 'application/json';
  }

  const config: RequestInit = {
    method,
    headers: { ...defaultHeaders, ...headers },
  };

  if (body) {
    config.body = isFormData ? body : JSON.stringify(body);
  }

  let response = await fetch(`${API_BASE}${endpoint}`, config);

  // If 401, try refreshing the token
  if (response.status === 401 && token) {
    const refreshToken = localStorage.getItem('refresh_token');
    if (refreshToken) {
      const refreshRes = await fetch(`${API_BASE}/auth/refresh/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh: refreshToken }),
      });
      if (refreshRes.ok) {
        const data = await refreshRes.json();
        localStorage.setItem('access_token', data.access);
        if (data.refresh) localStorage.setItem('refresh_token', data.refresh);
        defaultHeaders['Authorization'] = `Bearer ${data.access}`;
        config.headers = { ...defaultHeaders, ...headers };
        response = await fetch(`${API_BASE}${endpoint}`, config);
      } else {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/admin/login';
        throw new Error('Session expired');
      }
    }
  }

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: response.statusText }));
    if (error.detail) {
      throw new Error(error.detail);
    }
    // Format field-level validation errors into readable messages
    const messages = Object.entries(error)
      .map(([key, val]) => `${key}: ${Array.isArray(val) ? val.join(', ') : val}`)
      .join('; ');
    throw new Error(messages || response.statusText);
  }

  if (response.status === 204) return {} as T;
  return response.json();
}

// ─── Auth ───
export const authApi = {
  login: (username: string, password: string) =>
    request<{ access: string; refresh: string }>('/auth/login/', {
      method: 'POST',
      body: { username, password },
    }),
  me: () => request<{ id: number; username: string; email: string; first_name: string; last_name: string }>('/auth/me/'),
};

// ─── Dashboard ───
export const dashboardApi = {
  stats: () => request('/admin/dashboard/'),
};

// ─── Blog Posts (Admin) ───
export const adminBlogApi = {
  list: (params?: string) => request(`/admin/blogs/${params ? '?' + params : ''}`),
  get: (id: string) => request(`/admin/blogs/${id}/`),
  create: (data: any, isFormData = false) =>
    request('/admin/blogs/', { method: 'POST', body: data, isFormData }),
  update: (id: string, data: any, isFormData = false) =>
    request(`/admin/blogs/${id}/`, { method: 'PATCH', body: data, isFormData }),
  delete: (id: string) => request(`/admin/blogs/${id}/`, { method: 'DELETE' }),
};

// ─── Categories (Admin) ───
export const adminCategoryApi = {
  list: () => request('/admin/categories/'),
  create: (data: any) => request('/admin/categories/', { method: 'POST', body: data }),
  update: (id: string, data: any) => request(`/admin/categories/${id}/`, { method: 'PATCH', body: data }),
  delete: (id: string) => request(`/admin/categories/${id}/`, { method: 'DELETE' }),
};

// ─── Tags (Admin) ───
export const adminTagApi = {
  list: () => request('/admin/tags/'),
  create: (data: any) => request('/admin/tags/', { method: 'POST', body: data }),
  delete: (id: string) => request(`/admin/tags/${id}/`, { method: 'DELETE' }),
};

// ─── Contacts (Admin) ───
export const adminContactApi = {
  list: (params?: string) => request(`/admin/contacts/${params ? '?' + params : ''}`),
  markRead: (id: string) => request(`/admin/contacts/${id}/mark_read/`, { method: 'POST' }),
  delete: (id: string) => request(`/admin/contacts/${id}/`, { method: 'DELETE' }),
};

// ─── Upload ───
export const uploadApi = {
  image: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return request<{ url: string }>('/admin/upload/', { method: 'POST', body: formData, isFormData: true });
  },
};

// ─── Public Blog ───
export const publicBlogApi = {
  list: (params?: string) => request(`/blog/${params ? '?' + params : ''}`),
  get: (slug: string) => request(`/blog/${slug}/`),
  categories: () => request('/categories/'),
};

// ─── Public Contact ───
export const publicContactApi = {
  submit: (data: any) => request('/contact/', { method: 'POST', body: data }),
};

// ─── Chat (Public) ───
export const chatApi = {
  sendMessage: async function* (data: { message: string; session_id?: string; visitor_name?: string; visitor_email?: string }) {
    const res = await fetch(`${API_BASE}/chat/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Chat request failed');
    const reader = res.body?.getReader();
    if (!reader) throw new Error('No reader');
    const decoder = new TextDecoder();
    let buffer = '';
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n\n');
      buffer = lines.pop() || '';
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          try {
            yield JSON.parse(line.slice(6));
          } catch {}
        }
      }
    }
  },
  history: (sessionId: string) => request(`/chat/history/?session_id=${sessionId}`),
};

// ─── Knowledge Base (Admin) ───
export const adminKBApi = {
  list: (params?: string) => request(`/admin/knowledge-base/${params ? '?' + params : ''}`),
  get: (id: string) => request(`/admin/knowledge-base/${id}/`),
  create: (data: any) => request('/admin/knowledge-base/', { method: 'POST', body: data }),
  update: (id: string, data: any) => request(`/admin/knowledge-base/${id}/`, { method: 'PATCH', body: data }),
  delete: (id: string) => request(`/admin/knowledge-base/${id}/`, { method: 'DELETE' }),
};

// ─── Chat Sessions (Admin) ───
export const adminChatApi = {
  list: (params?: string) => request(`/admin/chat-sessions/${params ? '?' + params : ''}`),
  get: (id: string) => request(`/admin/chat-sessions/${id}/`),
  delete: (id: string) => request(`/admin/chat-sessions/${id}/`, { method: 'DELETE' }),
};
