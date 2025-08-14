import axios, { AxiosResponse } from 'axios';
import { Page, Link, AnalyticsData, PaginatedResponse } from '../types';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class PageService {
  async getPages(): Promise<Page[]> {
    const response: AxiosResponse<Page[]> = await axios.get(`${API_URL}/pages`);
    return response.data;
  }

  async getPage(id: string): Promise<Page> {
    const response: AxiosResponse<Page> = await axios.get(`${API_URL}/pages/${id}`);
    return response.data;
  }

  async createPage(data: Partial<Page>): Promise<Page> {
    const response: AxiosResponse<Page> = await axios.post(`${API_URL}/pages`, data);
    return response.data;
  }

  async updatePage(id: string, data: Partial<Page>): Promise<Page> {
    const response: AxiosResponse<Page> = await axios.put(`${API_URL}/pages/${id}`, data);
    return response.data;
  }

  async deletePage(id: string): Promise<void> {
    await axios.delete(`${API_URL}/pages/${id}`);
  }

  async duplicatePage(id: string): Promise<Page> {
    const response: AxiosResponse<Page> = await axios.post(`${API_URL}/pages/${id}/duplicate`);
    return response.data;
  }

  async getPublicPage(username: string, pageName?: string): Promise<Page> {
    const url = pageName 
      ? `${API_URL}/public/${username}/${pageName}`
      : `${API_URL}/public/${username}`;
    const response: AxiosResponse<Page> = await axios.get(url);
    return response.data;
  }

  async trackPageView(pageId: string, data?: any): Promise<void> {
    await axios.post(`${API_URL}/analytics/page-view`, {
      pageId,
      ...data,
    });
  }

  async trackLinkClick(linkId: string, data?: any): Promise<void> {
    await axios.post(`${API_URL}/analytics/link-click`, {
      linkId,
      ...data,
    });
  }

  async getPageAnalytics(pageId: string, period?: string): Promise<AnalyticsData> {
    const response: AxiosResponse<AnalyticsData> = await axios.get(
      `${API_URL}/analytics/page/${pageId}`,
      { params: { period } }
    );
    return response.data;
  }

  async uploadImage(file: File, type: 'avatar' | 'background' | 'thumbnail'): Promise<string> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);

    const response: AxiosResponse<{ url: string }> = await axios.post(
      `${API_URL}/upload/image`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    return response.data.url;
  }
}

class LinkService {
  async getLinks(pageId: string): Promise<Link[]> {
    const response: AxiosResponse<Link[]> = await axios.get(`${API_URL}/links`, {
      params: { pageId },
    });
    return response.data;
  }

  async createLink(data: Partial<Link>): Promise<Link> {
    const response: AxiosResponse<Link> = await axios.post(`${API_URL}/links`, data);
    return response.data;
  }

  async updateLink(id: string, data: Partial<Link>): Promise<Link> {
    const response: AxiosResponse<Link> = await axios.put(`${API_URL}/links/${id}`, data);
    return response.data;
  }

  async deleteLink(id: string): Promise<void> {
    await axios.delete(`${API_URL}/links/${id}`);
  }

  async reorderLinks(pageId: string, linkIds: string[]): Promise<void> {
    await axios.put(`${API_URL}/links/reorder`, {
      pageId,
      linkIds,
    });
  }

  async duplicateLink(id: string): Promise<Link> {
    const response: AxiosResponse<Link> = await axios.post(`${API_URL}/links/${id}/duplicate`);
    return response.data;
  }

  async getLinkAnalytics(linkId: string, period?: string): Promise<AnalyticsData> {
    const response: AxiosResponse<AnalyticsData> = await axios.get(
      `${API_URL}/analytics/link/${linkId}`,
      { params: { period } }
    );
    return response.data;
  }
}

export const pageService = new PageService();
export const linkService = new LinkService();