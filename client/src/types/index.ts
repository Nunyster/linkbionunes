// Tipos de usuário
export interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  isActive: boolean;
  isAdmin: boolean;
  planId?: string;
  planExpiresAt?: string;
  language: 'pt' | 'en';
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
  plan?: Plan;
}

// Tipos de plano
export interface Plan {
  id: string;
  name: string;
  description?: string;
  price: number;
  currency: string;
  billingCycle: 'monthly' | 'yearly' | 'lifetime';
  features: PlanFeatures;
  isActive: boolean;
  isDefault: boolean;
  position: number;
  createdAt: string;
  updatedAt: string;
}

export interface PlanFeatures {
  maxPages: number;
  maxLinksPerPage: number;
  customDomain: boolean;
  analytics: boolean;
  customCss: boolean;
  removeWatermark: boolean;
  prioritySupport: boolean;
}

// Tipos de página
export interface Page {
  id: string;
  userId: string;
  name: string;
  slug: string;
  title: string;
  description?: string;
  avatar?: string;
  backgroundImage?: string;
  backgroundColor: string;
  textColor: string;
  buttonStyle: ButtonStyle;
  theme?: string;
  analyticsConfig?: PageAnalytics;
  customCss?: string;
  isActive: boolean;
  isPublic: boolean;
  customDomain?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  viewCount: number;
  socialLinks: Record<string, string>;
  createdAt: string;
  updatedAt: string;
  links?: Link[];
  user?: User;
}

export interface PageAnalytics {
  googleAnalytics?: string;
  facebookPixel?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  ogImage?: string;
  enableClickTracking?: boolean;
  enableViewTracking?: boolean;
}

export interface ButtonStyle {
  backgroundColor: string;
  textColor: string;
  borderRadius: string;
  fontSize: string;
  padding: string;
  border?: string;
  shadow?: string;
}

// Tipos de link
export interface Link {
  id: string;
  pageId: string;
  title: string;
  url?: string;
  description?: string;
  icon?: string;
  thumbnail?: string;
  type: 'external' | 'internal' | 'modal' | 'whatsapp' | 'phone' | 'email';
  modalContent?: ModalContent;
  internalContent?: string;
  position: number;
  isActive: boolean;
  clickCount: number;
  style: Partial<ButtonStyle>;
  scheduledStart?: string;
  scheduledEnd?: string;
  targetBlank: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ModalContent {
  type: 'image' | 'video';
  content: string;
  title?: string;
}

// Tipos de analytics
export interface Analytics {
  id: string;
  pageId: string;
  linkId?: string;
  type: 'page_view' | 'link_click';
  ipAddress?: string;
  userAgent?: string;
  referer?: string;
  country?: string;
  city?: string;
  device?: string;
  browser?: string;
  os?: string;
  timestamp: string;
}

export interface AnalyticsData {
  totalViews: number;
  totalClicks: number;
  uniqueVisitors: number;
  topLinks: Array<{
    id: string;
    title: string;
    clicks: number;
  }>;
  viewsByDate: Array<{
    date: string;
    views: number;
    clicks: number;
  }>;
  deviceStats: Array<{
    device: string;
    count: number;
  }>;
  countryStats: Array<{
    country: string;
    count: number;
  }>;
}

// Tipos de domínio
export interface Domain {
  id: string;
  userId: string;
  domain: string;
  status: 'pending' | 'active' | 'expired' | 'cancelled';
  registrar?: string;
  registrationDate?: string;
  expirationDate?: string;
  autoRenew: boolean;
  dnsConfigured: boolean;
  sslEnabled: boolean;
  price?: number;
  currency: string;
  purchaseOrderId?: string;
  createdAt: string;
  updatedAt: string;
}

// Tipos de autenticação
export interface AuthResponse {
  message: string;
  token: string;
  refreshToken: string;
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

// Tipos de API
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Tipos de formulário
export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'textarea' | 'select' | 'checkbox' | 'file' | 'color';
  placeholder?: string;
  required?: boolean;
  options?: Array<{ value: string; label: string }>;
  validation?: {
    min?: number;
    max?: number;
    pattern?: RegExp;
    custom?: (value: any) => string | null;
  };
}

// Tipos de contexto
export interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<User>) => Promise<void>;
}

export interface LanguageContextType {
  language: 'pt' | 'en';
  setLanguage: (lang: 'pt' | 'en') => void;
  t: (key: string) => string;
}

// Tipos de componentes
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

export interface InputProps {
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  className?: string;
}

// Tipos de drag and drop
export interface DragItem {
  id: string;
  index: number;
  type: string;
}

export interface DropResult {
  draggableId: string;
  type: string;
  source: {
    droppableId: string;
    index: number;
  };
  destination?: {
    droppableId: string;
    index: number;
  } | null;
}

// Tipos de upload
export interface UploadedFile {
  file: File;
  preview?: string;
  progress?: number;
  error?: string;
}

export interface FileUploadResponse {
  url: string;
  filename: string;
  size: number;
  mimetype: string;
}