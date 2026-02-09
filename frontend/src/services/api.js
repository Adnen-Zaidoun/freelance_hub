// API Service

const detectPlatform = () => {
  try {
    if (typeof window !== 'undefined' && typeof document !== 'undefined') return 'web';
  } catch (e) {}
  try {
    if (typeof navigator !== 'undefined' && navigator.product === 'ReactNative') {
      const userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : '';
      if (userAgent.includes('Android')) return 'android';
      if (userAgent.includes('iPhone') || userAgent.includes('iPad') || userAgent.includes('iPod')) return 'ios';
      return 'react-native';
    }
  } catch (e) {}
  return 'unknown';
};

const getLocalIP = () => {
  const envIP = process.env?.EXPO_PUBLIC_API_IP || process.env?.API_IP;
  if (envIP && typeof envIP === 'string' && envIP.trim()) return envIP.trim();
  return '192.168.100.17';
};

const computeBaseUrl = () => {
  const rawEnv = process.env?.EXPO_PUBLIC_API_URL;
  const envUrl = typeof rawEnv === 'string' ? rawEnv.trim() : undefined;
  if (envUrl && envUrl.length > 0) {
    let normalized = envUrl.replace(/\/+$/, '');
    if (!normalized.endsWith('/api')) normalized = normalized.endsWith('/') ? normalized + 'api' : normalized + '/api';
    return normalized;
  }

  const platform = detectPlatform();
  const localIP = getLocalIP();

  if (platform === 'web') {
    const host = (typeof window !== 'undefined' && window.location && window.location.hostname) ? window.location.hostname : 'localhost';
    return `http://${host}:5000/api`;
  }
  if (platform === 'android') return process.env?.EXPO_PUBLIC_ANDROID_API_URL || 'http://10.0.2.2:5000/api';
  if (platform === 'ios') return process.env?.EXPO_PUBLIC_IOS_API_URL || 'http://localhost:5000/api';
  return `http://${localIP}:5000/api`;
};

let API_BASE_URL = null;
const getApiBaseUrl = () => {
  if (!API_BASE_URL) API_BASE_URL = computeBaseUrl();
  return API_BASE_URL;
};

class ApiService {
  constructor() { this.token = null; }
  setToken(token) { this.token = token; }
  getBaseUrl() { return getApiBaseUrl(); }

  async testConnection() {
    try {
      const baseUrl = this.getBaseUrl();
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      try {
        const response = await fetch(`${baseUrl}/health`, { method: 'GET', signal: controller.signal, headers: { 'Content-Type': 'application/json' } });
        clearTimeout(timeoutId);
        if (!response.ok) throw new Error(`Server responded with status ${response.status}`);
        const data = await response.json();
        return { success: true, data, url: baseUrl };
      } catch (fetchError) {
        clearTimeout(timeoutId);
        throw fetchError;
      }
    } catch (error) {
      const baseUrl = this.getBaseUrl();
      const errorMessage = error.message || 'Connection failed';
      const isTimeout = error.name === 'AbortError' || errorMessage.includes('timeout');
      const isNetworkError = errorMessage.includes('Network request failed') || errorMessage.includes('Failed to fetch') || errorMessage.includes('ERR_CONNECTION_REFUSED');
      return { success: false, error: errorMessage, url: baseUrl, isTimeout, isNetworkError, suggestions: this.getConnectionSuggestions(baseUrl, isTimeout, isNetworkError) };
    }
  }

  getConnectionSuggestions(baseUrl, isTimeout, isNetworkError) {
    const suggestions = [];
    if (isNetworkError || isTimeout) {
      suggestions.push('1. Make sure the backend server is running: node server.js or npm start in the root directory');
      suggestions.push('2. Verify the server is listening on port 5000');
      suggestions.push('3. Check if the IP address is correct for your network');
      if (baseUrl.includes('10.0.2.2')) suggestions.push('4. For Android emulator: ensure backend is running on host machine');
      else if (baseUrl.includes('localhost') || baseUrl.includes('127.0.0.1')) suggestions.push('4. For iOS simulator: backend on same machine');
      else {
        suggestions.push('4. For physical device: ensure device and computer are on the same WiFi');
        suggestions.push('5. Set EXPO_PUBLIC_API_URL with the correct IP if needed');
      }
      suggestions.push('6. Check firewall allows port 5000');
    }
    return suggestions;
  }

  async request(endpoint, options = {}) {
    const safeEndpoint = `/${String(endpoint || '').trim()}`.replace(/\/+/, '/');
    const API_BASE = getApiBaseUrl();
    const url = `${API_BASE}${safeEndpoint}`;
    const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
    const isFormData = options.body instanceof FormData;
    if (isFormData && headers['Content-Type']) delete headers['Content-Type'];
    const config = { method: options.method || 'GET', ...options, headers };
    if (this.token) { config.headers = config.headers || {}; config.headers.Authorization = `Bearer ${this.token}`; }

    try {
      const response = await fetch(url, config);
      const contentType = response.headers.get('content-type') || '';
      let data = contentType.includes('application/json') ? await response.json() : { raw: await response.text() };
      if (!response.ok) {
        const err = new Error((data && data.error) || response.statusText || 'Request failed');
        err.status = response.status;
        err.code = data && data.code ? data.code : undefined;
        err.details = data;
        throw err;
      }
      return { data };
    } catch (error) {
      if (typeof error?.status === 'undefined') {
        error.code = error.code || 'NETWORK_ERROR';
        error.url = url;
        const errorMessage = error.message || '';
        if (errorMessage.includes('Network request failed') || errorMessage.includes('Failed to fetch') || errorMessage.includes('ERR_CONNECTION_REFUSED') || errorMessage.includes('ECONNREFUSED')) {
          error.isNetworkError = true;
          error.baseUrl = API_BASE;
          error.suggestions = this.getConnectionSuggestions(API_BASE, false, true);
        }
      }
      throw error;
    }
  }

  async register(userData) { return this.request('/auth/register', { method: 'POST', body: JSON.stringify(userData) }); }
  async login(credentials) { return this.request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }); }
  async logout() { return this.request('/auth/logout', { method: 'POST' }); }
  async getProfile() { return this.request('/auth/profile'); }
  async getJobs(filters = {}) { const q = new URLSearchParams(filters).toString(); return this.request(`/jobs?${q}`); }
  async getJob(id) { return this.request(`/jobs/${id}`); }
  async createJob(jobData) { return this.request('/jobs', { method: 'POST', body: JSON.stringify(jobData) }); }
  async updateJob(id, jobData) { return this.request(`/jobs/${id}`, { method: 'PUT', body: JSON.stringify(jobData) }); }
  async deleteJob(id) { return this.request(`/jobs/${id}`, { method: 'DELETE' }); }
  async applyToJob(applicationData) { return this.request('/applications', { method: 'POST', body: JSON.stringify(applicationData) }); }
  async getMyApplications() { return this.request('/applications/my-applications'); }
  async getJobApplications(jobId) { return this.request(`/applications/job/${jobId}`); }
  async updateApplicationStatus(id, status) { return this.request(`/applications/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) }); }
  async getConversations() { return this.request('/messages/conversations'); }
  async getConversation(id) { return this.request(`/messages/conversation/${id}`); }
  async sendMessage(messageData) { return this.request('/messages', { method: 'POST', body: JSON.stringify(messageData) }); }
  async getNotifications() { return this.request('/notifications'); }
  async markNotificationRead(id) { return this.request(`/notifications/${id}/read`, { method: 'PUT' }); }
  async markAllNotificationsRead() { return this.request('/notifications/read-all', { method: 'PUT' }); }
  async getEarnings() { return this.request('/earnings'); }
  async getPayments() { return this.request('/payments'); }
  async createPayment(paymentData) { return this.request('/payments/create', { method: 'POST', body: JSON.stringify(paymentData) }); }
  async getUserProfile(userId) { return this.request(`/profile/${userId}`); }
  async updateProfile(profileData) { return this.request('/profile', { method: 'PUT', body: JSON.stringify(profileData) }); }
  async uploadAvatar(file) {
    const formData = new FormData();
    formData.append('avatar', file);
    return this.request('/profile/avatar', { method: 'POST', body: formData, headers: {} });
  }
}

export default new ApiService();
